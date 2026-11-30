# Brain Breaks – daily episode playbook

Kids' series on Kyle's channel about healing after a head injury, starring Muscle Hero.
Episode 1 ("What Happens When You Bump Your Head?") was built with the files in this folder.
The daily scheduled task follows this playbook. Read the whole thing before starting.

## Where things live

- Episode queue (topics, statuses, rules): Google Doc **"Brain Breaks – Episode Queue"** (id 1qV2L1hHY7slM4U_9JWU5Y4BGSRYCImDTUrKmV64dvpw).
- Kyle's recordings: Google Drive folder **"Brain Breaks Recordings"** (id 15kUsitnH2JS8k7jgs4pa35bPS2fPlMoh). Kyle records in iPhone Voice Memos (an .m4a,
  small enough for the Drive connector's 10 MB download limit) and names it with the episode number, e.g. "Ep 2".
- Episode Prep docs: one per episode, "Episode Prep – Brain Breaks Ep N – <title> – <date>", same Drive folder as the queue.
- Character and style bible: Drive doc "Paper Hero Club – Character & Style Bible". Read it every run (id 17KMzcpVp0V-p2qr59X6QR46BEagF1PvN9E9xs8bTpkg).
- Published episodes: `blueprint/` in this repo (live at https://mh-hq-cinematic.github.io/blueprint/#brain-breaks).

## Each run (daily, about 10 AM Eastern)

1. Open the queue. Find the newest episode marked **LINES SENT**.
   - If there is one: look in "Brain Breaks Recordings" for a file whose name has that episode number.
     - Found: download it, cut it (see "Cutting"), build with Kyle's voice. Mark the row RECORDED, then DONE.
     - Not found: build it with the AI fallback voice for Muscle Hero (vidIQ **Chris – iP95p4xoKVk53GoZ742B**). Mark DONE (AI VOICE).
   - If there is none (first run): skip to step 3.
2. Publish the finished episode to the blueprint page (see "Publishing"). Push to `main`.
3. Write the NEXT queued episode: Episode Prep doc (summary, set, cast, numbered script, Kyle's lines), mark it
   LINES SENT (date) in the queue, and put Kyle's lines in the queue doc under "TODAY'S LINES TO RECORD" as a plain numbered list.
4. Finish with a short summary: which episode was published, with which voice, and the new lines for Kyle.

## Episode rules

- 60–90 seconds. 5–7 Muscle Hero lines, short, warm, a little self-deprecating. Last line always "Do it the Muscle Hero way!"
- One Brain Breaks skill or idea per episode, kid-level (ages 4–10). Gentle: no blood, no scary injury scenes.
- Safety messages only: rest, tell a grown-up, see a doctor, helmets. No medical claims, no treatment advice.
- Cast and voices (vidIQ, generate all non-Kyle lines of an episode in ONE `vidiq_voiceover_generate` call with `scriptLines`):
  Marigold = Jessica cgSgspJ2msm6clMCkdW9 · Foxy Fax = Sarah EXAVITQu4vr4xnSDxMaL · Dot the Sloth = Will bIHbv24MWmeRgasZH58o
  (or speech bubbles) · Bull = hoof tap only · Translation Mice = cards only · Tiny Theo and the class = speech bubbles.
- Only original music and sound (audio.py synthesizes everything). No famous songs.
- Captions only for words you are sure of. With Kyle's voice, use Picsart transcription (`picsart_media_transcribe`,
  needs a public URL) or skip captions for uncertain lines. With the AI voice, the script is exact, so caption everything.

## Building (files in this folder)

Work in a scratch folder, copy these files in.
- `cut.py` cuts Kyle's recording into clips from word timings (`words.json` = list of {start,end}); long pauses are trimmed to 1.2 s, breaths kept.
  Cleaning: highpass 80 Hz, light noise reduction, short fades, loudnorm -16. Clips named "Brain Breaks Ep N Line K - <Title>.m4a".
- `timeline.py` builds `tl.json`: event list (title, foxy, enter, mh lines with captions + word times, mice, mg, theo, dot, score, end)
  with mouth envelopes. Edit the event order and line text for each episode.
- `scene_src.html` is the classroom scene (Muscle Hero on crutches, Marigold, three kids, Dot, Bull at the window, mice, thought clouds,
  STOP/BREATHE/REST cards, balloon, helmets, end card with Venmo QR "For grown-ups"). Copy it and change the props, cards and title
  text for the new episode; keep the paper-cutout look (dark offset edge, highlight strip, contact shadows).
- `build.py` injects `tl.json` and `qr.txt` → `scene.html`. `snap.js <times…>` takes snapshots: check bubbles stay off faces before rendering.
- `render.js` renders 24 fps frames → `video.mp4` (about 6 min for 2:40). Run it in the background.
- `audio.py` mixes voices + original SFX/music → `mix.wav`; then `ffmpeg ... loudnorm=I=-16:TP=-1.5` and mux.
- Verify with volumedetect. Make a 720p copy for the site: `-vf scale=1280:720 -b:v 300k` (two-pass), audio 96k.

## Publishing on the blueprint page

- Files: `blueprint/brain-breaks-epN.mp4` (720p) and `blueprint/brain-breaks-epN-poster.jpg`.
- Insert a new `<figure>` right after the `<!-- BB-NEW-EPISODES-GO-HERE -->` marker in `blueprint/index.html`
  (newest first), copying Episode 1's figure: title, 1–2 sentence summary, grown-ups note, Download button + "Open the video file" link.
- Keep at most 14 episodes on the page. Remove the oldest figure and its mp4/poster when adding the 15th (GitHub Pages site limit is 1 GB).
- Commit to `main` with a short message and push.
