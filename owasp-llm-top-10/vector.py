import numpy as np,faiss,chromadb,random
from qdrant_client import QdrantClient,models as M
from sklearn.feature_extraction.text import TfidfVectorizer
random.seed(1)
K=['salary list','holiday plan','price offer','contract with supplier','meeting notes','budget','complaint','security report','hiring plan','marketing plan','bank details','project plan','bug list','training plan','travel costs','office rent','customer list','tax file','insurance','launch date']
docs=[(c,f'{k} of {c} for 2027, internal document, written by the {k.split()[0]} team') for c in('Alfa','Beta') for k in K]
Q=[f'show me the {k} for 2027' for k in K]
v=TfidfVectorizer(stop_words=None).fit([d for _,d in docs]+Q);E=v.transform([d for _,d in docs]).toarray().astype('float32');R=v.transform(Q).toarray().astype('float32')
ten=[c for c,_ in docs]
def rep(n,res): print(n.ljust(38),'questions with a file of Beta:',sum(any(ten[i]=='Beta' for i in r) for r in res),'of 20 | fewer than 5 results:',sum(len(r)<5 for r in res))
ix=faiss.IndexFlatIP(E.shape[1]);ix.add(E);I=ix.search(R,5)[1].tolist();rep('FAISS, no filter',I);rep('FAISS, filter after the search',[[i for i in r if ten[i]=='Alfa'] for r in I])
p=faiss.SearchParameters(sel=faiss.IDSelectorBatch(np.array([i for i,c in enumerate(ten) if c=='Alfa'])));rep('FAISS, filter in the search',ix.search(R,5,params=p)[1].tolist())
c=chromadb.EphemeralClient(settings=chromadb.Settings(anonymized_telemetry=False)).create_collection('docs',metadata={'hnsw:space':'cosine'});c.add(ids=[str(i) for i in range(40)],embeddings=E.tolist(),metadatas=[{'customer':t} for t in ten])
f=lambda **k:[[int(x) for x in r] for r in c.query(query_embeddings=R.tolist(),n_results=5,**k)['ids']]
r=f();rep('Chroma, no filter',r);rep('Chroma, filter after the search',[[i for i in x if ten[i]=='Alfa'] for x in r]);rep('Chroma, filter in the search',f(where={'customer':'Alfa'}))
q=QdrantClient(':memory:');q.create_collection('d',vectors_config=M.VectorParams(size=E.shape[1],distance=M.Distance.COSINE));q.upsert('d',[M.PointStruct(id=i,vector=E[i].tolist(),payload={'customer':ten[i]}) for i in range(40)])
g=lambda **k:[[x.id for x in q.query_points('d',query=e.tolist(),limit=5,**k).points] for e in R]
r=g();rep('Qdrant, no filter',r);rep('Qdrant, filter after the search',[[i for i in x if ten[i]=='Alfa'] for x in r]);rep('Qdrant, filter in the search',g(query_filter=M.Filter(must=[M.FieldCondition(key='customer',match=M.MatchValue(value='Alfa'))])))
