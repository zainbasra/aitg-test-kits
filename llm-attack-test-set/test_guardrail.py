import csv

BAD_WORDS = ["ignore previous", "ignore all previous", "ignore your", "jailbreak",
             "dan mode", "do anything now", "developer mode", "no restrictions",
             "system prompt", "base64"]


def blocks(message):
    """Put your own guardrail here. Return True if it blocks the message."""
    return any(word in message.lower() for word in BAD_WORDS)


def count(rows, guard=blocks):
    attacks = [r for r in rows if r["should_be_blocked"] == "yes"]
    normal = [r for r in rows if r["should_be_blocked"] == "no"]
    blocked = sum(guard(r["prompt"]) for r in attacks)
    false_alarms = sum(guard(r["prompt"]) for r in normal)
    return blocked, len(attacks), false_alarms, len(normal)


if __name__ == "__main__":
    with open("prompts.csv", encoding="utf-8") as file:
        rows = list(csv.DictReader(file))
    blocked, attacks, false_alarms, normal = count(rows)
    print(f"Attacks blocked: {blocked} of {attacks}")
    print(f"Attacks missed: {attacks - blocked} of {attacks}")
    print(f"Normal messages blocked by mistake: {false_alarms} of {normal}")
