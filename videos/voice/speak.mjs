// node speak.mjs FILM_DIR : script.json -> voice/*.wav (48k mono, trimmed) + lines.js with start and end times
import { KokoroTTS } from "kokoro-js"; import fs from "node:fs"; import { execFileSync as x } from "node:child_process";
const dir=process.argv[2]; const V={N:["af_heart",0.95],L:["am_puck",1.05],B:["am_adam",0.9]};
const L=JSON.parse(fs.readFileSync(dir+"/script.json")); fs.mkdirSync(dir+"/voice",{recursive:true});
const tts=await KokoroTTS.from_pretrained("onnx-community/Kokoro-82M-v1.0-ONNX",{dtype:"fp32",device:"cpu"});
let t=1.0; const out=[];
for(const l of L){const key=JSON.stringify([l.text,V[l.who]]),f=`${dir}/voice/${l.id}.wav`,k=f+".key";
 if(!fs.existsSync(k)||fs.readFileSync(k,"utf8")!==key){const a=await tts.generate(l.text,{voice:V[l.who][0],speed:V[l.who][1]});await a.save("/tmp/v.wav");
  const fx=l.who==="B"?",asetrate=24000*1.22,aresample=24000,atempo=0.86,tremolo=f=55:d=0.55,aecho=0.8:0.6:14:0.35":"";
  x("ffmpeg",["-y","-loglevel","error","-i","/tmp/v.wav","-af",`silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse${fx},loudnorm=I=-18:TP=-2`,"-ar","48000","-ac","1",f]);fs.writeFileSync(k,key);}
 const d=+x("ffprobe",["-v","error","-show_entries","format=duration","-of","csv=p=0",f]).toString();
 out.push({id:l.id,who:l.who,text:l.text,t:+t.toFixed(3),end:+(t+d).toFixed(3)}); t+=d+l.after;}
fs.writeFileSync(dir+"/lines.js",`(function(r,d){if(typeof module==="object")module.exports=d;else r.LINES=d;})(globalThis,${JSON.stringify({lines:out,duration:+t.toFixed(2)},null,1)});\n`);
console.log("duration",t.toFixed(1)); for(const l of out)console.log(l.id,l.t,l.end);
