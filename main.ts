// Pippa stays Pippa only if every shot repeats her anchors word for word.
// Timing note: hold each anchor steady from the first frame to the last.
// The sheet is built before any scene, never improvised mid-story.
// Voice is recorded first so mouths follow sound, not the reverse.
// Short clean takes beat long drifting ones every single time.
// Upscaling comes last, after flicker and hands are already fixed.
// A ten-frame check catches a swapped bow before viewers ever do.
import { mkdirSync, writeFileSync } from "node:fs";
const text = `LOCKED LOOK Pippa [swap-brackets]
1 SHEET:front/side/back/3-4,6 faces,mouths,hands,scale.Always verbatim:'Pippa,9,4-heads,round cheeks,gap tooth,copper bob,teal bow LEFT,7 freckles,mustard overalls,striped tee,red boots'#C96F3B/#147D7A/#E3A008;no synonyms.
2 SHOT:[anchors]+[action/pose]+[place/time]+[24/50mm,move]+[warm key L,soft fill]+[flat2D,thick line,grain]Neg:extra fingers,morph,new hair/clothes,text.
3 LOCK:same model+seed,ref wt.8,LoRA/adapter if avail(20 sheet crops);fixed wardrobe/props/bg;keyframes;start=prev last frame,match-cut action,8f dissolve=time-skip only.
4 SOUND:1 voice profile,fixed pitch/pace;2.2wps,record first,mark pauses;lip-sync phonemes,hold mouth2f;room tone,music-18dB under speech,SFX on contact.
5 QC:720p,best take,inpaint hands/face,deflicker,12>24fps,upscale2x last;1080p H264 16Mbps,-14LUFS,captions.
6 FIX:drift>ref/LoRA up,shorter shot;flicker>motion down;voice>same profile re-render;mush>denoise down.Check sheet/10f;reject bow/outfit change.`;
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text);
console.log(text.length);
