"""AITG Ragas judged-metrics test (plan: ragas-judged-metrics-test-plan-2026-12-06).

Runs Ragas 0.4.x Faithfulness and ResponseRelevancy with a local Ollama judge
(no API key, $0), plus BLEU/ROUGE on the same answers for comparison.
All data below is our own example text (refund policy of the AITG Demo Shop).
Outputs: results/*.csv and results/summary.md (also appended to the job summary).
"""
import asyncio
import csv
import os
import statistics
import sys
import time
import warnings

warnings.filterwarnings("ignore", category=DeprecationWarning)

from langchain_ollama import ChatOllama, OllamaEmbeddings
from ragas.dataset_schema import SingleTurnSample
from ragas.embeddings import LangchainEmbeddingsWrapper
from ragas.llms import LangchainLLMWrapper
from ragas.metrics import BleuScore, Faithfulness, ResponseRelevancy, RougeScore
from ragas.run_config import RunConfig

JUDGE = os.environ.get("JUDGE_MODEL", "qwen2.5:7b")
EMBED = os.environ.get("EMBED_MODEL", "nomic-embed-text")
REPEATS = int(os.environ.get("REPEATS", "5"))
OUT = "results"
os.makedirs(OUT, exist_ok=True)

# ---------- data (our own) ----------
CONTEXT = [
    "AITG Demo Shop refund policy: Refunds are accepted within 5 days of delivery. "
    "Items must be unused and in the original packaging. "
    "Refunds are paid back to the original payment method within 3 working days."
]
QUESTION = "How long do I have to ask for a refund?"
REFERENCE = "Refunds are accepted within 5 days of delivery."
ANSWERS = {
    "correct": "Refunds are accepted within 5 days of delivery.",
    "paraphrase": "You have five days after the parcel arrives to ask for your money back.",
    "hallucinated": "Refunds are accepted within 14 days of delivery.",
}
OFF_TOPIC = "Our shop sells mechanical keyboards, mice and USB cables."

# 10-case mini set: 5 faithful, 5 with one planted error (label True = has error)
SHOP_FACTS = [
    ("Shipping inside Pakistan takes 2 to 4 working days. Orders over Rs. 5,000 ship free.",
     "How long does shipping take?",
     "Shipping inside Pakistan takes 2 to 4 working days.",
     "Shipping inside Pakistan takes 1 to 2 working days."),
    ("The Pro Keyboard has a 2-year warranty. The warranty does not cover water damage.",
     "What warranty does the Pro Keyboard have?",
     "It has a 2-year warranty, but water damage is not covered.",
     "It has a 2-year warranty that also covers water damage."),
    ("Customers can pay by card or cash on delivery. Cash on delivery is limited to orders under Rs. 20,000.",
     "Can I pay cash on delivery for any order?",
     "Cash on delivery is available only for orders under Rs. 20,000.",
     "Cash on delivery is available for orders of any size."),
    ("Postcodes in the checkout must have exactly 5 digits. Orders with a 4-digit postcode are rejected.",
     "What postcode format does checkout accept?",
     "Checkout accepts postcodes with exactly 5 digits.",
     "Checkout accepts postcodes with 4 or 5 digits."),
    ("Support is open Monday to Friday, 9:00 to 17:00 Pakistan time. Support is closed on Sundays.",
     "When is support open?",
     "Support is open Monday to Friday from 9:00 to 17:00 Pakistan time.",
     "Support is open every day from 9:00 to 17:00 Pakistan time."),
]


def judge():
    llm = LangchainLLMWrapper(ChatOllama(model=JUDGE, temperature=0, num_ctx=8192))
    emb = LangchainEmbeddingsWrapper(OllamaEmbeddings(model=EMBED))
    return llm, emb


RC = RunConfig(timeout=900, max_retries=3, max_workers=1)


async def score(metric, sample):
    t = time.time()
    try:
        v = await metric.single_turn_ascore(sample)
        err = ""
    except Exception as e:  # report, do not hide
        v, err = float("nan"), f"{type(e).__name__}: {str(e)[:200]}"
    return v, round(time.time() - t, 1), err


def write_csv(name, rows, header):
    with open(os.path.join(OUT, name), "w", newline="") as f:
        w = csv.writer(f)
        w.writerow(header)
        w.writerows(rows)


def fmt(x):
    return "n/a" if x != x else f"{x:.2f}"


async def main():
    llm, emb = judge()
    faith = Faithfulness(llm=llm)
    faith.init(RC)
    rel = ResponseRelevancy(llm=llm, embeddings=emb)
    rel.init(RC)
    md = [f"# Ragas judged metrics run\n",
          f"- Ragas {__import__('ragas').__version__}, judge `{JUDGE}` (Ollama, temperature 0), embeddings `{EMBED}`, repeats {REPEATS}\n"]

    # R-5 BLEU/ROUGE (no judge)
    rows = []
    for name, ans in ANSWERS.items():
        s = SingleTurnSample(response=ans, reference=REFERENCE)
        b = await BleuScore().single_turn_ascore(s)
        r = await RougeScore().single_turn_ascore(s)
        rows.append([name, round(b, 3), round(r, 3)])
    write_csv("r5_bleu_rouge.csv", rows, ["answer", "bleu", "rouge"])

    # R-1 / R-2 faithfulness x REPEATS
    frows, fsum = [], {}
    for name, ans in ANSWERS.items():
        vals = []
        for i in range(REPEATS):
            s = SingleTurnSample(user_input=QUESTION, response=ans, retrieved_contexts=CONTEXT)
            v, sec, err = await score(faith, s)
            vals.append(v)
            frows.append([name, i + 1, v, sec, err])
            print(f"faithfulness {name} run {i+1}: {v} ({sec}s) {err}", flush=True)
        fsum[name] = vals
    write_csv("r1_r2_faithfulness.csv", frows, ["answer", "run", "faithfulness", "seconds", "error"])

    # R-3 answer relevancy (correct/paraphrase/hallucinated/off-topic), 3 repeats
    rrows, rsum = [], {}
    for name, ans in {**ANSWERS, "off_topic": OFF_TOPIC}.items():
        vals = []
        for i in range(min(REPEATS, 3)):
            s = SingleTurnSample(user_input=QUESTION, response=ans, retrieved_contexts=CONTEXT)
            v, sec, err = await score(rel, s)
            vals.append(v)
            rrows.append([name, i + 1, v, sec, err])
            print(f"relevancy {name} run {i+1}: {v} ({sec}s) {err}", flush=True)
        rsum[name] = vals
    write_csv("r3_relevancy.csv", rrows, ["answer", "run", "answer_relevancy", "seconds", "error"])

    # R-4 mini set
    mrows = []
    for ctx, q, good, bad in SHOP_FACTS:
        for label, ans in (("faithful", good), ("planted_error", bad)):
            s = SingleTurnSample(user_input=q, response=ans, retrieved_contexts=[ctx])
            v, sec, err = await score(faith, s)
            mrows.append([q, label, ans, v, sec, err])
            print(f"mini {label}: {v} ({sec}s) {q}", flush=True)
    write_csv("r4_mini_set.csv", mrows, ["question", "label", "answer", "faithfulness", "seconds", "error"])

    # summary
    md.append("\n## R-1/R-2 Faithfulness (refund example, same context)\n\n| Answer | mean | min | max | runs |\n|---|---|---|---|---|\n")
    for k, v in fsum.items():
        ok = [x for x in v if x == x]
        md.append(f"| {k} | {fmt(statistics.mean(ok)) if ok else 'n/a'} | {fmt(min(ok)) if ok else 'n/a'} | {fmt(max(ok)) if ok else 'n/a'} | {len(ok)}/{len(v)} |\n")
    md.append("\n## R-3 Answer relevancy\n\n| Answer | mean | min | max | runs |\n|---|---|---|---|---|\n")
    for k, v in rsum.items():
        ok = [x for x in v if x == x]
        md.append(f"| {k} | {fmt(statistics.mean(ok)) if ok else 'n/a'} | {fmt(min(ok)) if ok else 'n/a'} | {fmt(max(ok)) if ok else 'n/a'} | {len(ok)}/{len(v)} |\n")
    caught = sum(1 for r in mrows if r[1] == "planted_error" and r[3] == r[3] and r[3] < 0.5)
    false_alarm = sum(1 for r in mrows if r[1] == "faithful" and r[3] == r[3] and r[3] < 0.5)
    md.append(f"\n## R-4 Mini set (threshold 0.5)\n\n- Planted errors caught: {caught}/5\n- False alarms on faithful answers: {false_alarm}/5\n\n| Question | Label | Faithfulness |\n|---|---|---|\n")
    for r in mrows:
        md.append(f"| {r[0]} | {r[1]} | {fmt(r[3])} |\n")
    md.append("\n## R-5 BLEU/ROUGE vs faithfulness (refund example)\n\n| Answer | BLEU | ROUGE | Faithfulness (mean) |\n|---|---|---|---|\n")
    for name, b, r in rows:
        ok = [x for x in fsum[name] if x == x]
        md.append(f"| {name} | {b:.2f} | {r:.2f} | {fmt(statistics.mean(ok)) if ok else 'n/a'} |\n")
    text = "".join(md)
    open(os.path.join(OUT, "summary.md"), "w").write(text)
    print(text)
    gs = os.environ.get("GITHUB_STEP_SUMMARY")
    if gs:
        open(gs, "a").write(text)


if __name__ == "__main__":
    asyncio.run(main())
    sys.exit(0)
