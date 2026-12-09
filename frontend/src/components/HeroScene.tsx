import { useEffect, useRef } from 'react';
type Point3D = { x: number; y: number; z: number };
const vertices: Point3D[] = [{x:-1,y:-1,z:-1},{x:1,y:-1,z:-1},{x:1,y:1,z:-1},{x:-1,y:1,z:-1},{x:-1,y:-1,z:1},{x:1,y:-1,z:1},{x:1,y:1,z:1},{x:-1,y:1,z:1}];
const edges = [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
export default function HeroScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current; const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    let width=0,height=0,dpr=1,frame=0,raf=0,px=0,py=0,tx=0,ty=0;
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const particles=Array.from({length:145},(_,i)=>({x:((i*127.1)%997)/997,y:((i*311.7)%991)/991,r:.5+((i*13)%10)/10,p:i*.73}));
    const resize=()=>{const r=canvas.getBoundingClientRect();width=r.width;height=r.height;dpr=Math.min(devicePixelRatio||1,1.6);canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);};
    const pointer=(e:PointerEvent)=>{const r=canvas.getBoundingClientRect();tx=((e.clientX-r.left)/r.width-.5)*.25;ty=((e.clientY-r.top)/r.height-.5)*.2;};
    const project=(p:Point3D,a:number,t:number)=>{const x=p.x*Math.cos(a)-p.z*Math.sin(a),z=p.x*Math.sin(a)+p.z*Math.cos(a),y=p.y*Math.cos(t)-z*Math.sin(t),depth=p.y*Math.sin(t)+z*Math.cos(t),perspective=3.8/(3.8+depth),s=Math.min(width*.24,height*.31,190);return{x:width*.56+x*s*perspective,y:height*.5+y*s*perspective};};
    const draw=()=>{frame++;px+=(tx-px)*.035;py+=(ty-py)*.035;ctx.clearRect(0,0,width,height);
      const glow=ctx.createRadialGradient(width*.56,height*.5,3,width*.56,height*.5,width*.48);glow.addColorStop(0,'rgba(0,55,210,.18)');glow.addColorStop(.6,'rgba(0,25,100,.06)');glow.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=glow;ctx.fillRect(0,0,width,height);
      particles.forEach(p=>{ctx.fillStyle='rgba(45,105,255,'+(.25+(Math.sin(frame*.018+p.p)+1)*.24)+')';ctx.beginPath();ctx.arc(p.x*width,p.y*height,p.r,0,Math.PI*2);ctx.fill();});
      const pts=vertices.map(p=>project(p,(reduced?.55:frame*.0035)+px,-.35+py));ctx.save();ctx.lineWidth=1.35;ctx.strokeStyle='rgba(24,91,255,.9)';ctx.shadowColor='rgba(0,75,255,.95)';ctx.shadowBlur=14;
      edges.forEach(([a,b])=>{ctx.beginPath();ctx.moveTo(pts[a].x,pts[a].y);ctx.lineTo(pts[b].x,pts[b].y);ctx.stroke();});ctx.restore();
      ctx.save();ctx.translate(width*.56,height*.5);ctx.rotate(-.42+px*.3);ctx.strokeStyle='rgba(0,75,255,.32)';ctx.lineWidth=1;
      for(let i=0;i<3;i++){ctx.beginPath();ctx.ellipse(0,0,Math.min(width*(.22+i*.045),270+i*35),Math.min(height*(.17+i*.035),175+i*28),i*.22,0,Math.PI*2);ctx.stroke();}ctx.restore();
      if(!reduced)raf=requestAnimationFrame(draw);
    };
    resize();draw();const observer=new ResizeObserver(resize);observer.observe(canvas);canvas.addEventListener('pointermove',pointer);
    return()=>{cancelAnimationFrame(raf);observer.disconnect();canvas.removeEventListener('pointermove',pointer);};
  },[]);
  return <div className="hero-scene" aria-hidden="true"><canvas ref={canvasRef}/></div>;
}