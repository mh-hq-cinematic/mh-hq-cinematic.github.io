# Comic Book Cartoon format
Saved Jan 1, 2027. First episode: "Forearm or Underarm Crutches? Muscle Hero Explains" (youtube.com/watch?v=xqEug_4qfKU). Kyle called it great and asked to reuse it. He is open to changing and improving the graphics and captions every time, so treat this as a starting point.

## The look (1080x1920, 24 fps, under 3 minutes)
- Halftone comic page, thick black panel borders, a black strip across the top (ad note, or PAPER HERO CLUB and MuscleHeroHQ.fit).
- Kyle's lines: big picture panel on top, Kyle in the lower right panel, white speech bubble on his left with the tail at his mouth, mini Muscle Hero in the lower left.
- Muscle Hero's lines: one full-page panel, bubble on top, tail to his head, spiky bubble for shouting.
- Words start pale and turn dark as each phrase is spoken. Shout words are red. Comic Relief Bold for bubbles, Anton for big sound-effect words.
- One wild gag per episode (here: BOING through the ceiling, muscles on muscles, page shake).
- Full episode ends on a card with the link, the code and MuscleHeroHQ.fit.

## Kyle's panel: two choices
- `camera`: his own video. Use it when he is looking at the camera.
- `talk`: photo of Kyle (as/kyle-talk.jpg) with a paper-puppet jaw that moves with his voice. Use it whenever he is NOT looking at the camera. Kyle asked for this.
- Photos of Kyle ready to use: as/kyle-talk.jpg (new crutches, mouth already set up) and as/kyle-chair.jpg (smiling in his wheelchair; Kyle likes this one, saved Jan 1, 2027; the mouth still needs its jaw outline drawn for this photo). The chair photo suits flashbacks, such as the "Brave Is a Rep" idea.

## Steps (work in a folder such as /home/claude/v; scripts have that path inside)
1. Recording: one phone video, about 3 seconds between lines. Check it with ffprobe. Sideways video needs `transpose=1`. Pull `a.wav` (mono, 16 kHz).
2. Put the script in lines.txt, one line per row. Add any new words to dict.txt (sounds of the word).
3. `align.py` matches the script to his pauses and writes init.json. Good sign: every line ends on one of the longest gaps. Read the printout before going on. If a line ends in the middle of a stretch of speech, he probably changed or repeated something: ask him.
4. `timeline.py` tightens pauses (0.2 s inside a line, 0.42 s between lines) and writes tl.json. Extra time for a gag is added there.
5. For `camera`, pull frames to fr/ (see the crop used here: `transpose=1,crop=660:926:420:994,fps=24,scale=564:-2`). Re-check the crop for each recording.
6. Edit the scenes in scene_template.html (`SC` = Kyle's picture panels, `full()` = Muscle Hero pages). Then `make_scene.py camera` or `make_scene.py talk`.
7. `snap.py 3 15 40 ...` takes test pictures. Look at every line once. Keep bubbles off faces and pictures.
8. `audio.py` cleans and evens out his voice, adds sound effects and an original beat that ducks under him.
9. `render.py START END out.mp4` in two halves at once, then join with ffmpeg and loudnorm I=-15.
10. Send the MP4 in chat. He watches it for bubble timing, since Claude can't hear audio.

Images pulled from elsewhere on the site: crutches/spring.jpg, grips.jpg, hero.jpg and blueprint/kyle-new-crutches.jpg go in as/. `draw_crutches.py` makes the cartoon crutches.

## Posting
- Push the MP4 to tmp/, import the raw.githubusercontent.com link (pinned to the commit) to vidIQ, post, then delete the copy.
- YouTube: public, ad note and link first in the description. Kyle switches on paid promotion himself.
- Site: YouTube player first in Daily Episodes.
- TikTok: no product episodes about crutches (branded content can't promote medical devices). Make a short cut with no product, link, code or ad strip. Lines 14 to 16 became "My Equipment".
