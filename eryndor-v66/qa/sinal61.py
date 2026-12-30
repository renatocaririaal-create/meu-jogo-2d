from playwright.sync_api import sync_playwright
from pathlib import Path
import sys
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=sys.argv[1])
 a=b.new_page()
 for mute in [False,True]:
    peak=a.evaluate("""async mute=>{const p={mute},mixer=new OfflineAudioContext(1,48000,24000),master=mixer.createGain();master.gain.value=.76;master.connect(mixer.destination);
    """+Path("src/sinal61.js").read_text()+"""
    bellSound61();let data=(await mixer.startRendering()).getChannelData(0);return data.reduce((x,y)=>Math.max(x,Math.abs(y)),0)}""",mute)
    print(mute,peak)
    assert peak==0 if mute else .01<peak<.14
