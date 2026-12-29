import math,struct,sys,wave
for name,f in (('bell',880),('chime',523)):
    with wave.open(f'{sys.argv[1]}/{name}.wav','wb') as w:
        w.setparams((1,2,22050,0,'NONE',''))
        w.writeframes(b''.join(struct.pack('<h',int(20000*math.exp(-4*(i%22050)/22050)*math.sin(2*math.pi*f*i/22050))) for i in range(22050*4)))
