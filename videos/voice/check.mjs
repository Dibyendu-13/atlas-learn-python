// node check.mjs FILM... : listen to each voice line and show the ones heard differently from the script
import { pipeline } from "@huggingface/transformers"; import fs from "node:fs"; import { execFileSync as x } from "node:child_process";
const p=await pipeline("automatic-speech-recognition","onnx-community/whisper-base.en",{dtype:"fp32",device:"cpu"});
const num={zero:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,twelve:12,fifteen:15,seventy:70,eighty:80,ninety:90};
const n=s=>s.toLowerCase().replace(/one hundred and twenty/g,"120").replace(/two hundred and forty/g,"240").replace(/i'm/g,"i am").replace(/[^a-z0-9' ]/g," ").split(/\s+/).filter(Boolean).map(w=>w in num?String(num[w]):w).join(" ");
for(const f of process.argv.slice(2)){const d=`/home/claude/films/${f}`;let bad=0;const L=JSON.parse(fs.readFileSync(d+"/script.json"));
 for(const l of L){const b=x("ffmpeg",["-loglevel","error","-i",`${d}/voice/${l.id}.wav`,"-af","apad=pad_dur=0.6","-ar","16000","-ac","1","-f","f32le","-"],{maxBuffer:1e8});const t=(await p(new Float32Array(b.buffer.slice(b.byteOffset,b.byteOffset+b.length)))).text;if(n(t)!==n(l.text)){bad++;console.log(`${f} ${l.id}\n  wrote: ${l.text}\n  heard: ${t.trim()}`)}}console.log(f,L.length-bad,"of",L.length,"exact");}
