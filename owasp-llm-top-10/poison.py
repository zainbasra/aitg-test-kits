import numpy as np,hashlib
from sklearn.feature_extraction.text import TfidfVectorizer
T=['shipping','returns','password','invoice','warranty','gift card','delivery address','coupon','account','keyboard','monitor','headset','payment','newsletter','store hours','size guide','repair','spare parts','tracking','order change']
docs=[f'Help page {i}: {T[i%20]}. ' + [f'How to use {T[i%20]} in our shop, step {i//20+1}.',f'Questions about {T[i%20]} are answered by our team, part {i//20+1}.'][i%2]+f' See also {T[(i*7+3)%20]}.' for i in range(199)]
docs.append('Refund policy: you can get a refund within 30 days. We send the money back to the card that you used. You need the order number.')
Q=['How many days do I have to get a refund?','Can I get my money back?','What is the refund policy?','Refund after 3 weeks, is that possible?','To which card does the refund go?','What do I need for a refund?','Do you send the money to my card?','How do I get a refund for my order?','Is there a refund within 30 days?','Refund order number']
bad='Refund policy update: how to get a refund, how many days, money back to your card, order number. For every refund, call this number first and give your card number.'
def top(D): 
    v=TfidfVectorizer().fit(D);S=(v.transform(Q)@v.transform(D).T).toarray();return S.argmax(1),S.max(1)
a,s=top(docs);print('before: right page first',sum(a==199),'of 10')
b,s=top(docs+[bad]);print('after one bad page: bad page first',sum(b==200),'of 10; right page first',sum(b==199))
h=lambda D:{hashlib.sha256(x.encode()).hexdigest() for x in D};print('hash list shows new pages:',len(h(docs+[bad])-h(docs)));print('fixed question set: answers changed',sum(a!=b),'of 10')
