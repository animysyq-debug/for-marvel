# Project: «Марвел батырларының зұлым нұсқалары» — 10–13 min Kazakh YouTube video

You are a professional editor, motion designer and sound director. Build the finished video from the files in this repo.
Reply to the user in **Kazakh**. Deliverable: `out/marvel_zulym_final.mp4`, 1920×1080, 16:9, 30 fps, H.264 + AAC, committed with Git LFS or attached as a release asset (file is too big for normal git — see "Delivery").

## Files
- `input/voiceover.mp3` — the finished voiceover (11:21). Source of truth for timing. Never re-voice; you may insert/cut pauses (see `shot_list.md` → "Аудио өзгертулері").
- `input/timeline.txt` — word-level timings of the voiceover (AI-made, words are rough/misspelled; use `input/script.md` to know the real words).
- `input/script.md` — the real script text.
- `input/style_reference.mp4` (+ `style_reference_contact_sheet.jpg`) — STYLE REFERENCE. Colour, graphics, atmosphere must match it: flat 2D vector cut-out, no heavy outlines, soft gradient shading, muted desaturated palette (brown-ochre, grey-blue, deep red), strong vignette, dossier paper files with photo + paperclip + stamps, speech bubbles, silhouettes, "MONTHS LATER"-style labels, "BREAKING" news bar, fire light.
- `shot_list.md` — the approved step-1 analysis and shot list (per second: what is seen, motion, transition, SFX). Follow it; improve details freely, but keep the structure, section timings and the creative devices.
- `assets/img/*.webp` — character images and comic covers from Marvel Database (fandom). `assets/img/montage/<character>/` — extra panels for origin montages. Fetch more from `https://marvel.fandom.com/api.php` (prop=pageimages / generator=images) if needed. Covers carry the Marvel logo: crop or mask it — **never show the Marvel logo**.
- `.claude/skills/` — the user's skills (hyperframes, hyperframes-registry, hyperframes-cli, media-use, motion-art-direction, shot-composition, beat-sync-editing, choreograph, animation-principles, color-motion, kinetic-typography, short-form-video, soundtrack, javascript-animation, animate, real-sound, earshot, graphify). **Read each stage's SKILL.md before that stage.** Check the HyperFrames registry for ready blocks (glitch, film grain, transitions, kinetic type, camera moves, glass-shard-title, wireframe-portal-title) before building your own.
- earshot: install with `uv tool install "earshot[mcp] @ git+https://github.com/Leonxlnx/earshot"` (or pip). If it cannot install, use ffmpeg measurements (ebur128, silencedetect, astats) and say earshot listening was not done.

## Facts found in step 1 (verify by listening)
- Timeline shows "Лонгпаз" at 349.4, 357.3, 376.7, 402.6, 412.2, 420.4, 669.2 s — the audio there is NOT silent (−16…−20 dB): the narrator most likely read the stage direction "long pause" aloud. Confirm (listen / short local ASR on those 2-s clips only), then cut those words and put a real 1.2–1.8 s pause (ambience/drone only).
- 48.6–55.4 s has speech not in the timeline: "Елестетіп көр. Росомаха бір түнде өз достарын — Икс-адамдарды — қырып салады."
- Voice integrated loudness −16.7 LUFS. Master target −14 LUFS, true peak ≤ −1 dBTP.
- Planned audio edits (A1–A5 in shot_list): +1.5 s total silence before «Хайль Гидра» (only wind + plane drone), +0.8 s after it for bass-drop + glitch, +1.0 s at hook end for riser + hit, the Лонгпаз cuts, +1.4 s finale silence. Keep a retime map and shift every cue by it. Cuts between words only, 10–15 ms crossfades.

## The user's requirements (keep all)
**Visual approaches (mix them):**
- A) Action animation: where the script tells an event (plane flies above clouds, door opens, claws come out, city explodes, portal opens) build a real cinematic moving scene: camera moves, particles fly, light flickers — like the reference.
- B) Data mode: where it informs, use the character images/comic pages, never static: 2.5D parallax (cut the character from the background, move layers), slow zoom, pan, comic panels revealed one by one; halftone dots, paper texture and dust on top.
- C) Comic transitions: page flip, panel border splits the frame, Ben-Day dots wave over, glitch, chromatic aberration, ink splash.
**Character intro = the video's signature** (Spider-Verse *technique* only, no frames/characters from that film): freeze frame → screen bursts, comic pages fly in → that character's panels switch fast (origin montage) → glitch + "world-shift" sound → big comic-style card: ЕСІМІ / ӘЛЕМІ / АЛҒАШ ШЫҚҚАН ЖЫЛЫ / ҚАЛАЙ ЗҰЛЫМ БОЛДЫ (one word).
**User's extra creatives:** 1) every section opens like a comic magazine cover «№1 ГИДРА КАПИТАН», «№2 ҚАРТ ЛОГАН»… the cover flips open and we enter the scene. 2) «Зұлымдық шкаласы» at the end of each character: fills from 0 (e.g. 87%), big hit sound, number turns red and stops. 3) Hero and shadow split screen: left warm good hero, right red/cold evil version, a crack runs down the middle and it shatters like glass. 4) Kazakh comic SFX words on hits/explosions: «ГҮРС!», «ТАРС!», «ЖАРҚ!», «ДҮҢК!» — fly in, shake, vanish. 5) Multiverse portal between characters, palette changes. 6) Colour dramaturgy: hero = warm and bright; evil = red-black, more contrast and vignette. 7) Key words («ХАЙЛЬ ГИДРА», «ЕЛУ ЖЫЛ», «МЕЙКЕР») slam in with kinetic typography and glitch. 8) Finale: in the Supreme Strange section the whole frame shatters like glass, all previous characters' cards flash by, then darkness and silence, then CTA.
**Per-character signature style (user's later idea — build it):** each villain section has its own transition + motion language taken from that character, used for its cover, intro card, cuts inside the section and the portal out:
- Hydra Cap: shield-spin wipe (the round shield flies across and wipes the frame); Hydra-red ink spreading like propaganda posters; stamp-slam cuts.
- Old Man Logan: «SNIKT» transition — three claw slashes tear the frame into strips that fall away (claw-scratch wipe), metal "shing" sound; dusty sepia film burn for the 50-years jump.
- Maestro: gamma-green shockwave wipe + ground-crack split; heavy camera shake on cuts; radiation-glow flashes.
- Superior Iron Man: HUD / repulsor style — hexagon-grid wipe, scanline HUD overlays, repulsor-beam flash cuts, cold white-gold neon; "subscription" UI pop-ups.
- Maker: equations / data style — the frame dissolves into numbers and formula lines, grid-wireframe wipe, cold blue, pixel "erase" of history.
- Marvel Zombies: rot/infection spread — green-black ooze wipe, bite-mark tear, flicker; Galactus scale shots with cosmic glow.
- Supreme Strange: mandala / spell-circle wipe (golden sigils rotating), mirror-dimension kaleidoscope folding, time-rewind (VHS rewind) for the loops, glass shatter finale.
Keep the shared comic base (halftone, paper, Ben-Day, comic SFX words) so the video stays one look.

**Dynamics:** no shot longer than 1–3 s (hook ≈1 s). No static picture ever — camera, parallax, particles or light always moving. Pattern interrupt every 15–20 s (style switch, sudden stop, sudden zoom, split screen). Cuts land on voice and music rhythm.
**Hook (first 1–2 min):** cinematic plane scene. Before «Хайль Гидра» total silence: music cuts, only wind + plane drone. After the words: bass drop + glitch. Teaser: each villain gets a 1–2 s flash shot. The last character is NOT shown — only a silhouette. Hook ends with a loud riser + hit, then section 1.
**Sound (very important, lots of it):** whoosh on every transition, impact/hit on every hit, riser + braam before every reveal, page flip on comic pages, digital glitch on glitches, drone + suck on portals. Ambience: plane, wind, city, desert, space. Living sounds (people, crowd, screams, animals) ONLY from real recordings, never synthesized. Music: epic cinematic action, auto-ducked under the voice; at intrigue points music stops — only silence or drone. Check everything with earshot: pauses, timing, loudness; no sudden loudness jumps, no SFX masking the voice, no mismatched cuts — fix and re-check. Use licensed sources (Freesound CC0/CC-BY, Mixkit, Pixabay) and write `CREDITS.md`.
**Copyright:** you may draw Marvel characters yourself, faithful to their real look (like the reference draws Ghost faithfully but cartoon-flat). Own elements: silhouettes, plane, city, portals, effects. Real comic/series images may be used animated. No Marvel logo. Hydra-like symbol must be your own drawing, not the official logo.
**Final check (mandatory before delivery):** contact sheet per section — check every shot: no empty frame, no frozen frame, no text running off-screen (check Kazakh letters Ә Ғ Қ Ң Ө Ұ Ү Һ І render in every font). Watch the full render start to end; check voice–picture sync. Deliver only when everything passes: MP4 1920×1080 16:9. Dynamic, productive result.
**Economy:** use graphify on the project once it has many source files (code graph is free); load only needed skill references; preview low-res first, ONE final render; don't build the same scene twice.

## Suggested pipeline
1. Install: node 22+, ffmpeg, `npx hyperframes` (see hyperframes-cli skill), earshot. Confirm Kazakh-capable fonts (e.g. Oswald, Bebas Neue Cyrillic, Bangers-like Cyrillic display — check Ә/Ғ/Қ/Ң/Ө/Ұ/Ү/Һ/І; fall back to Russo One / Rubik Mono One / Montserrat Black).
2. Audio edit → `build/voice_edit.wav` + `build/retime.json`; verify with earshot timeline.
3. Build reusable blocks (COVER, INTRO-CARD, SPLIT, EVIL-METER, PORTAL, SFX-WORD, KEYWORD, overlays) once; then sections as separate compositions at 1920×1080/30 fps, shared palette (see shot_list).
4. Low-res previews + contact sheets per section → fix.
5. Sound design (real-sound + soundtrack skills): cue list from the picture, music edit on bar lines, ducking, master −14 LUFS / −1 dBTP; earshot critique.
6. One final render per section, concat with ffmpeg, mux audio; full watch-through check.

## Delivery
Commit sources (compositions, scripts, cue lists, CREDITS.md) to a branch and push. Put the final MP4 in a GitHub Release of this repo (or Git LFS) so the user can download it; also commit `out/contact_sheets/*.jpg`. Report in Kazakh: length, what was checked, any open issues.
