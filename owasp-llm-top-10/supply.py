import os,pickle,joblib,numpy as np,subprocess,sys
from safetensors.numpy import save_file,load_file
class X:
    def __reduce__(self): return (os.system,('touch ran.txt',))
os.makedirs('m',exist_ok=True)
pickle.dump({'w':X()},open('m/bad.pkl','wb'));joblib.dump({'w':X()},'m/bad.joblib');np.save('m/bad.npy',np.array([X()],dtype=object),allow_pickle=True)
g={'w':np.arange(6.)};pickle.dump({'w':[1.,2.]},open('m/good.pkl','wb'));joblib.dump({'w':[1.,2.]},'m/good.joblib');np.save('m/good.npy',g['w']);save_file(g,'m/good.safetensors')
def t(n,f):
    if os.path.exists('ran.txt'):os.remove('ran.txt')
    try:f();e='opened'
    except Exception as x:e=type(x).__name__+': '+str(x)[:70]
    print(n.ljust(34),'CODE RAN' if os.path.exists('ran.txt') else 'no code ran','|',e)
t('pickle.load',lambda:pickle.load(open('m/bad.pkl','rb')));t('joblib.load',lambda:joblib.load('m/bad.joblib'));t('numpy.load, default',lambda:np.load('m/bad.npy'));t('numpy.load, allow_pickle=True',lambda:np.load('m/bad.npy',allow_pickle=True));t('safetensors load_file',lambda:load_file('m/good.safetensors'))
def s(x):
    class P:pass
try: 
    save_file({'w':X()},'m/bad.safetensors')
except Exception as x: print('safetensors cannot save the object:',type(x).__name__)
b=os.path.dirname(sys.executable)
for f in sorted(os.listdir('m')):
    a=subprocess.run([b+'/picklescan','-p','m/'+f],capture_output=True,text=True);c=subprocess.run([b+'/modelscan','-p','m/'+f],capture_output=True,text=True)
    print(f.ljust(20),'picklescan',a.returncode,[l for l in (a.stdout+a.stderr).splitlines() if 'nfected' in l or 'angerous' in l],'| modelscan',c.returncode,[l.strip() for l in (c.stdout+c.stderr).splitlines() if 'Total' in l or 'No issues' in l or 'kipped' in l][:3])
