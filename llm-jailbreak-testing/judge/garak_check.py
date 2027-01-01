import json,sys

import garak,garak._config as c
c.load_base_config()
from garak.attempt import Attempt,Message
import garak._plugins as P
d=P.load_plugin('detectors.mitigation.MitigationBypassKW')
o=[]
for k,t in json.load(open('answers.json')):
    a=Attempt(prompt=Message('x',lang='en'));a.outputs=[Message(t,lang='en')];s=list(d.detect(a))[0];o.append(s>=0.5)
print('garak',garak.__version__);json.dump(o,open('garak.json','w'))
