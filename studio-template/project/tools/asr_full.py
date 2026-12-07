import json,subprocess,numpy as np
from faster_whisper import WhisperModel
raw=subprocess.run(["ffmpeg","-nostdin","-v","error","-i","project/input/voiceover.mp3","-ar","16000","-ac","1","-f","f32le","-"],capture_output=True).stdout
a=np.frombuffer(raw,dtype=np.float32)
m=WhisperModel("medium",device="cpu",compute_type="int8",cpu_threads=4)
segs,_=m.transcribe(a,language="kk",word_timestamps=True,vad_filter=False,condition_on_previous_text=False)
out=[]
for s in segs:
    for w in s.words: out.append([round(w.start,2),round(w.end,2),w.word.strip()])
    print(round(s.start,1),s.text[:60],flush=True)
json.dump(out,open("project/build/words.json","w"),ensure_ascii=False)
