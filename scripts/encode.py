# encode source clips to webm (vp9+opus) + mp4 (h264+aac) + webp poster, full length, audio kept.
# writes src/content/videos.json (size + audio) for the gallery.
# usage from the repo root: python3 -I scripts/encode.py [names…] [--posters]
# sources are the original downloads from the drive, kept outside the repo in SRC.
import json, re, subprocess, sys, os
from pathlib import Path
SRC = Path('/home/claude/media'); OUT = Path(__file__).resolve().parent.parent / 'public/media'
JOBS = {
  'new-delhi-marathon': {'reel': 'new-delhi-marathon/reel.mp4', 'jersey-reveal-2026': 'new-delhi-marathon/jersey-reveal-2026.mp4',
    'jersey-reveal': 'new-delhi-marathon/jersey-reveal.mp4', 'asics-ad': 'new-delhi-marathon/asics-ad.mp4', 'registration': 'new-delhi-marathon/registration.mp4'},
  'main-mission': {'cult-run-club': 'main-mission/cult-run-club.mp4', 'hyrox': 'main-mission/hyrox.mp4',
    'services': 'main-mission/slide-4.mp4', 'wellbeing-nutrition': 'main-mission/wellbeing-nutrition.mp4'},
  'appu-g': {'silver-bloom': 'appu-g/3d-a.mp4', 'ganesha-idol': 'appu-g/3d-b.mp4'},
  'weave-the-future': {'event-film': 'weave/v02.mp4', 'key-visual': 'weave/animation-1.mp4', 'block-printing': 'weave/v01.mp4',
    'visitor-moments': 'weave/v04.mp4', 'thrift-in': 'weave/v05.mp4', 'surplus-materials': 'weave/v06.mp4', 'fast-fashion': 'weave/v07.mp4',
    'designer-feature': 'weave/v08.mp4', 'heart-to-haat': 'weave/v09.mp4', 'upcycling-promo': 'weave/v10.mp4', 'disappearing-soundscapes': 'weave/v11.mp4'},
}
def probe(f):
    r = json.loads(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration:stream=codec_type,width,height','-of','json',str(f)]))
    v = next(s for s in r['streams'] if s['codec_type']=='video'); a = any(s['codec_type']=='audio' for s in r['streams'])
    if a:
        # a track of pure silence counts as no audio, so the page hides its sound button
        out = subprocess.run(['ffmpeg','-v','info','-t','30','-i',str(f),'-vn','-af','volumedetect','-f','null','-'], capture_output=True, text=True).stderr
        m = re.search(r'max_volume: (-?[\d.]+) dB', out)
        a = not (m and float(m.group(1)) < -60)
    return v['width'], v['height'], float(r['format']['duration']), a
def run(*a): subprocess.run(a, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
def poster(src, dst, dur, scale):
    # pick the sharpest, well-lit frame between 15% and 75% so the thumbnail is never blank or blurred
    from PIL import Image, ImageFilter, ImageStat
    best = None
    for p in (0.15, 0.25, 0.35, 0.45, 0.55, 0.65, 0.75):
        tmp = f'/tmp/pf-{p}.png'
        run('ffmpeg','-y','-v','error','-ss',f'{dur*p:.2f}','-i',str(src),'-frames:v','1','-vf',scale,tmp)
        grey = Image.open(tmp).convert('L')
        sharp = ImageStat.Stat(grey.filter(ImageFilter.FIND_EDGES)).stddev[0]
        light = ImageStat.Stat(grey).mean[0]
        score = sharp * min(light, 110) / 110
        if best is None or score > best[0]: best = (score, tmp)
    Image.open(best[1]).convert('RGB').save(dst, 'WEBP', quality=80, method=4)
POSTERS_ONLY = '--posters' in sys.argv
manifest = {}
only = [a for a in sys.argv[1:] if not a.startswith('--')]
for slug, clips in JOBS.items():
    (OUT/slug).mkdir(parents=True, exist_ok=True)
    for name, rel in clips.items():
        src = SRC/rel; w, h, dur, audio = probe(src)
        # cap the long side so reels stay light: 720 wide for vertical, 1280 wide for landscape
        if w >= h: tw = min(w, 1280)
        else: tw = min(w, 720)
        tw -= tw % 2; th = round(h * tw / w / 2) * 2
        scale = f'scale={tw}:{th}'
        key = f'/media/{slug}/{name}'; manifest[key] = {'width': tw, 'height': th, 'audio': audio}
        if only and name not in only: continue
        base = OUT/slug/name
        if POSTERS_ONLY:
            poster(src, f'{base}.webp', dur, scale); continue
        aw = ['-c:a','libopus','-b:a','96k'] if audio else ['-an']
        am = ['-c:a','aac','-b:a','128k'] if audio else ['-an']
        run('ffmpeg','-y','-v','error','-i',str(src),'-vf',scale,'-c:v','libvpx-vp9','-crf','40','-b:v','0','-deadline','good','-cpu-used','5','-row-mt','1',*aw,f'{base}.webm')
        run('ffmpeg','-y','-v','error','-i',str(src),'-vf',scale,'-c:v','libx264','-preset','veryfast','-crf','26','-pix_fmt','yuv420p','-movflags','+faststart',*am,f'{base}.mp4')
        poster(src, f'{base}.webp', dur, scale)
        print('done', key, tw, th, round(dur,1), 'audio' if audio else 'silent', flush=True)
(OUT.parent.parent / 'src/content/videos.json').write_text(json.dumps(manifest, indent=2) + '\n')
