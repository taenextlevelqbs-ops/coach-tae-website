"use client";
import {useRef,useState} from "react";
type Point={x:number;y:number;z:number;visibility?:number};
type Frame={t:number;points:Point[];angle:number|null};
const VERSION="0.10.22-rc.20250304";
function angle(a:Point,b:Point,c:Point,w:number,h:number){
 if([a,b,c].some(p=>(p.visibility??0)<.65))return null;
 const u=[(a.x-b.x)*w,(a.y-b.y)*h],v=[(c.x-b.x)*w,(c.y-b.y)*h];
 const d=Math.hypot(...u)*Math.hypot(...v);
 return d?Math.acos(Math.max(-1,Math.min(1,(u[0]*v[0]+u[1]*v[1])/d)))*180/Math.PI:null;
}
export default function Lab(){
 const video=useRef<HTMLVideoElement>(null),canvas=useRef<HTMLCanvasElement>(null),url=useRef(""),busy=useRef(false);
 const [src,setSrc]=useState(""),[side,setSide]=useState("right"),[frames,setFrames]=useState<Frame[]>([]),[index,setIndex]=useState(0),[status,setStatus]=useState("Choose a short side-view clip."),[running,setRunning]=useState(false);
 const ids=side==="right"?[12,14,16]:[11,13,15];
 function draw(f:Frame){
 const c=canvas.current,v=video.current;if(!c||!v)return;
 c.width=v.videoWidth;c.height=v.videoHeight;const g=c.getContext("2d");if(!g)return;
 g.drawImage(v,0,0);g.strokeStyle="#39efac";g.fillStyle="#39efac";g.lineWidth=3;
 for(const [a,b] of [[11,12],[11,13],[13,15],[12,14],[14,16],[11,23],[12,24],[23,24],[23,25],[25,27],[24,26],[26,28]]){
 const p=f.points[a],q=f.points[b];if(!p||!q||(p.visibility??0)<.65||(q.visibility??0)<.65)continue;
 g.beginPath();g.moveTo(p.x*c.width,p.y*c.height);g.lineTo(q.x*c.width,q.y*c.height);g.stroke();
 }
 }
 async function seek(v:HTMLVideoElement,t:number){if(Math.abs(v.currentTime-t)<.0001)return;await new Promise<void>((resolve,reject)=>{const timer=setTimeout(()=>{v.removeEventListener("seeked",done);reject(new Error("Video seek timed out"));},5000);function done(){clearTimeout(timer);resolve();}v.addEventListener("seeked",done,{once:true});v.currentTime=t;});}
 async function analyze(){
 const v=video.current;if(!v||busy.current)return;busy.current=true;setRunning(true);setFrames([]);setStatus("Loading pose model…");let model:any;
 try{
 if(!Number.isFinite(v.duration)||v.duration>15||v.duration<=0)throw new Error("Use a clip of 15 seconds or less.");
 const base="https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@"+VERSION;
 const load=Function("url","return import(url)") as (url:string)=>Promise<any>;
 const mp=await load(base+"/vision_bundle.mjs");
 const wasm=await mp.FilesetResolver.forVisionTasks(base+"/wasm");
 model=await mp.PoseLandmarker.createFromOptions(wasm,{baseOptions:{modelAssetPath:"https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_heavy/float16/1/pose_landmarker_heavy.task"},runningMode:"VIDEO",numPoses:1});
 v.pause();const result:Frame[]=[];
 for(let i=0;i<Math.ceil(v.duration*30);i++){
 const t=i/30;await seek(v,t);const p:Point[]=model.detectForVideo(v,i*1000/30).landmarks[0]??[];
 result.push({t,points:p,angle:p.length?angle(p[ids[0]],p[ids[1]],p[ids[2]],v.videoWidth,v.videoHeight):null});
 if(i%10===0){setStatus("Analyzing sample "+(i+1));await new Promise(r=>setTimeout(r,0));}
 }
 setFrames(result);setIndex(0);await seek(v,0);draw(result[0]);setStatus("Analysis complete. Review the sampled motion.");
 }catch(e){setStatus(e instanceof Error?e.message:"Analysis failed.");}finally{model?.close();busy.current=false;setRunning(false);}
 }
 async function inspect(i:number){const v=video.current;if(!v||!frames[i]||running)return;setIndex(i);try{await seek(v,frames[i].t);draw(frames[i]);}catch{setStatus("Unable to seek this frame.");}}
 const f=frames[index];
 return <main style={{maxWidth:900,margin:"auto",padding:24}}><h1>Coach Tae AI | QB Mechanics Lab</h1><p>Experimental private, on-device arm-motion review. Video is not uploaded. The pose model is downloaded from external hosts.</p><p>Use one athlete, full body visible, throwing-arm side, good lighting. Samples at 30 Hz; not native frame-by-frame for high-speed clips.</p><input aria-label="Choose video" type="file" accept="video/*" disabled={running} onChange={e=>{const file=e.target.files?.[0];if(!file)return;if(url.current)URL.revokeObjectURL(url.current);url.current=URL.createObjectURL(file);setSrc(url.current);setFrames([]);setStatus("Ready when video loads.");}}/><label> Throwing hand <select disabled={running} value={side} onChange={e=>{setSide(e.target.value);setFrames([]);}}><option value="right">Right</option><option value="left">Left</option></select></label><video ref={video} src={src||undefined} controls={!running} playsInline preload="auto" style={{width:"100%",maxHeight:420}}/><button disabled={!src||running} onClick={analyze}>Analyze throwing motion</button><p role="status">{status}</p><canvas ref={canvas} style={{width:"100%",display:frames.length?"block":"none"}}/>{f&&<section><label>Sample {index+1} / {frames.length}<input type="range" min={0} max={frames.length-1} value={index} onChange={e=>void inspect(Number(e.target.value))}/></label><p>Time: {f.t.toFixed(3)} s</p><p>Projected elbow angle: {f.angle===null?"Not reliably visible":f.angle.toFixed(1)+"°"}</p><p>2D projection only. No validated release detection, ball tracking, injury assessment or mechanics score. Coach review required.</p></section>}</main>;
}
