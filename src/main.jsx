import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowDownRight, ArrowUpRight, AtSign, Code2, Languages, Menu, Phone, X } from 'lucide-react';
import './styles.css';

const publicAsset = (path) => `${import.meta.env.BASE_URL}${path}`;

const content = {
  en: { nav:['About','Projects','Experience','Contact'], eyebrow:'DIGITAL TECHNOLOGY STUDENT · SURANAREE UNIVERSITY OF TECHNOLOGY', hello:"Hello, I'm", intro:'I like turning thoughtful ideas into useful digital experiences.', summary:'I’m studying Digital Technology at Suranaree University of Technology, following a Software Engineering career path. Through team projects, I’ve explored front-end and back-end development, UI/UX design, and building products around real needs.', explore:'Explore my work', about:'A little about me', projects:'Selected projects', projectSub:'A few things I’ve helped bring to life.', education:'Education', journey:'Experience & activities', skills:'Skills', techStack:'Tech stack', tools:'TOOLS & TECHNOLOGIES', languages:'LANGUAGES', contact:'Let’s make something useful.', contactText:'I’m open to conversations, new ideas, and opportunities to learn. Feel free to reach out.', email:'Write me an email', call:'Give me a call', footer:'Designed with curiosity. Built with care.', top:'Back to top', loading:'A portfolio in progress', loadingNote:'GATHERING THE DETAILS', cert:'Certificates', certNote:'Certificates can be added here when you are ready to share them.', gpa:'GPA', current:'PRESENT', graduated:'GRADUATED MAY 2024' },
  th: { nav:['เกี่ยวกับ','ผลงาน','ประสบการณ์','ติดต่อ'], eyebrow:'นักศึกษาดิจิทัลเทคโนโลยี · มหาวิทยาลัยเทคโนโลยีสุรนารี', hello:'สวัสดีครับ ผม', intro:'ผมชอบเปลี่ยนไอเดียที่ดีให้เป็นประสบการณ์ดิจิทัลที่ใช้งานได้จริง', summary:'ผมกำลังศึกษาสาขาดิจิทัลเทคโนโลยีที่มหาวิทยาลัยเทคโนโลยีสุรนารี ในเส้นทางวิศวกรรมซอฟต์แวร์ จากโปรเจกต์แบบทีม ผมได้เรียนรู้ทั้งการพัฒนาฝั่งหน้าบ้านและหลังบ้าน การออกแบบ UI/UX และการสร้างผลิตภัณฑ์จากความต้องการจริง', explore:'ดูผลงานของผม', about:'รู้จักผมอีกนิด', projects:'ผลงานที่เลือกมา', projectSub:'โปรเจกต์บางส่วนที่ผมได้ร่วมสร้าง', education:'การศึกษา', journey:'ประสบการณ์และกิจกรรม', skills:'ทักษะ', techStack:'เทคโนโลยีที่ใช้', tools:'เครื่องมือและเทคโนโลยี', languages:'ภาษา', contact:'มาสร้างสิ่งที่มีประโยชน์ด้วยกัน', contactText:'ผมยินดีพูดคุย แลกเปลี่ยนไอเดีย และเรียนรู้โอกาสใหม่ ๆ ติดต่อมาได้เลยครับ', email:'ส่งอีเมลหาผม', call:'โทรหาผม', footer:'ออกแบบด้วยความอยากรู้ สร้างด้วยความใส่ใจ', top:'กลับไปด้านบน', loading:'พอร์ตโฟลิโอกำลังพร้อม', loadingNote:'กำลังรวบรวมรายละเอียด', cert:'ใบรับรอง', certNote:'เพิ่มใบรับรองในส่วนนี้ได้เมื่อพร้อมแบ่งปัน', gpa:'เกรดเฉลี่ย', current:'ปัจจุบัน', graduated:'สำเร็จการศึกษา พ.ค. 2024' }
};
const projects = [
  { id:'01', name:'KuhlerTech Corporate Website', kind:'Web platform', desc:'Collaborated with two teammates to gather requirements, design, develop, and test a website for a real company, including a quotation system, shopping cart, and online job applications.', th:'ร่วมกับเพื่อนอีกสองคนเก็บความต้องการ ออกแบบ พัฒนา และทดสอบเว็บไซต์ให้บริษัทจริง มีระบบขอใบเสนอราคา ตะกร้าสินค้า และสมัครงานออนไลน์', mark:'K', tone:'mint', screenshots:['kuhlertech-01-home.png','kuhlertech-02-dashboard.png','kuhlertech-03-products.png'].map(name=>publicAsset(`images/${name}`)) },
  { id:'02', name:'FriendsFind Study Buddy App', kind:'Mobile application', desc:'Built a study buddy app with React Native, Expo, and JavaScript. Contributed to system diagrams, UI/UX design in Figma, and back-end development.', th:'ร่วมพัฒนาแอปหาเพื่อนอ่านหนังสือด้วย React Native, Expo และ JavaScript พร้อมทำแผนภาพระบบ ออกแบบ UI/UX ใน Figma และพัฒนาระบบหลังบ้าน', mark:'F', tone:'lilac', screenshots:['friendsfind-01-finder.png','friendsfind-02-chat.png','friendsfind-03-app-flow.png'].map(name=>publicAsset(`images/${name}`)) },
  { id:'03', name:'Mr. Smoothy Healthy Smoothie Store', kind:'E-commerce', desc:'Designed and developed a healthy smoothie shop website as a team project. Focused on UX/UI design and supported back-end and database development with JavaScript, Spring Boot, and Maven.', th:'ร่วมออกแบบและพัฒนาเว็บไซต์ร้านสมูทตี้เพื่อสุขภาพ เน้นงาน UX/UI พร้อมช่วยพัฒนาระบบหลังบ้านและฐานข้อมูลด้วย JavaScript, Spring Boot และ Maven', mark:'S', tone:'peach', screenshots:['smoothy-01-custom-menu.png','smoothy-02-confirm-order.png','smoothy-03-admin-menu.png'].map(name=>publicAsset(`images/${name}`)) }
];
const activities = [
  {name:'SUT-Digital Hackathon', year:'2026', image:publicAsset('images/digitech-hackathon-certificate.jpg'), desc:'Participated in a research-focused hackathon, collaborating with a team to develop a project.', th:'เข้าร่วมแฮกกาธอนที่เน้นงานวิจัย และทำงานร่วมกับทีมเพื่อพัฒนาโปรเจกต์'},
  {name:'SUT-Digitech Youth Leadership Program', year:'2026', image:publicAsset('images/youth-leadership-certificate.jpg'), desc:'Developed problem-solving, teamwork, and project management skills through hands-on activities.', th:'พัฒนาทักษะการแก้ปัญหา การทำงานเป็นทีม และการบริหารโครงการผ่านกิจกรรมลงมือทำ'}
];

function Loader({done,t}) { return <div className={`loader ${done?'loader--out':''}`} aria-hidden={done}><div className="loader__brand"><b>Y.</b><span>YANAPHAT<br/>PHONGSUNGNOEN</span></div><div className="loader__orb"><i/><i/><i/></div><div className="loader__bottom"><span>{t.loading}</span><span>{t.loadingNote} <i/></span></div><div className="loader__progress"><b/></div></div> }
function EducationCapIcon(){return <svg className="education-cap-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8 1 8.1l11 5.4 8.1-4V15h1.9V8.1L12 2.8Z"/><path d="M5 11.1v4.5c0 1.7 3.1 3.6 7 3.6s7-1.9 7-3.6v-4.5l-7 3.4-7-3.4Z"/><path d="M2.1 9.1v4.7a2 2 0 1 0 1.5.1v-4.1L2.1 9.1Z"/></svg>}
function Education({t}) { return <div className="about-education"><div className="subhead"><EducationCapIcon/><h2>{t.education}</h2></div><article className="timeline"><small>JUL 2024 — {t.current}</small><h3>Suranaree University of Technology</h3><p>Digital Technology<br/>Career Path: Software Engineering</p><b>{t.gpa}: 3.50</b></article><article className="timeline"><small>{t.graduated}</small><h3>Boonwattana School</h3><p>Science and Mathematics</p><b>{t.gpa}: 3.53</b></article></div> }
function ProjectGallery({images,name}) {
  const [active,setActive]=useState(0);
  useEffect(()=>{
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const timer=window.setInterval(()=>setActive(index=>(index+1)%images.length),3800);
    return()=>window.clearInterval(timer);
  },[images.length]);
  return <div className="project__art project-gallery" role="group" aria-label={`${name} screenshots`}>
    {images.map((image,index)=>{const offset=(index-active+images.length)%images.length;const position=offset===0?'active':offset===1?'next':'previous';return <img key={image} src={image} className={`project-gallery__slide project-gallery__slide--${position}`} alt="" aria-hidden="true"/>})}
    <span className="project-gallery__count">0{active+1} <i>/ 0{images.length}</i></span>
    <span className="project-gallery__dots" aria-label="Choose project image">{images.map((image,index)=><button type="button" className={index===active?'is-active':''} key={image} aria-label={`Show image ${index+1} of ${images.length} for ${name}`} aria-current={index===active?'true':undefined} onClick={()=>setActive(index)}/>)}</span>
  </div>;
}
function ParticlePortrait({src}) {
  const canvasRef=useRef(null), influenceRef=useRef(0), blendRef=useRef(0), pointerRef=useRef({x:-1000,y:-1000,vx:0,vy:0});
  useEffect(()=>{
    const canvas=canvasRef.current,ctx=canvas?.getContext('2d'); if(!canvas||!ctx)return;
    let width=0,height=0,particles=[],frame=0,disposed=false,lastDraw=0;
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const portrait=new Image();
    const resize=()=>{const rect=canvas.parentElement.getBoundingClientRect();width=rect.width;height=rect.height;const dpr=Math.min(window.devicePixelRatio||1,1.4);canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0)};
    const resizeObserver=new ResizeObserver(resize);resizeObserver.observe(canvas.parentElement);resize();
    portrait.onload=()=>{
      const sample=document.createElement('canvas');sample.width=portrait.naturalWidth;sample.height=portrait.naturalHeight;
      const sampleCtx=sample.getContext('2d',{willReadFrequently:true});sampleCtx.drawImage(portrait,0,0);
      const {data}=sampleCtx.getImageData(0,0,sample.width,sample.height);const stride=1;
      const pixels=[];
      for(let y=0;y<sample.height;y+=stride)for(let x=0;x<sample.width;x+=stride){
        if((x+y)%2)continue;
        const index=(y*sample.width+x)*4,r=data[index],g=data[index+1],b=data[index+2];
        if(data[index+3]>60)pixels.push({x:x/sample.width,y:y/sample.height,r,g,b});
      }
      // Shuffle the image samples so the loose sphere resolves into the portrait from every direction.
      for(let i=pixels.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pixels[i],pixels[j]]=[pixels[j],pixels[i]]}
      const golden=Math.PI*(3-Math.sqrt(5));
      particles=pixels.map((pixel,i)=>({...pixel,u:i*golden,v:i*golden*1.618,phase:Math.random()*Math.PI*2,shine:Math.random()}));
    };
    portrait.src=src;
    const smooth=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
    const draw=(now)=>{
      if(disposed)return;frame=requestAnimationFrame(draw);if(now-lastDraw<(reduced?1000/24:1000/36))return;lastDraw=now;if(!width||!height||!particles.length)return;
      const influence=influenceRef.current;const blend=reduced?(blendRef.current=influence):(blendRef.current+=(influence-blendRef.current)*.045);
      ctx.clearRect(0,0,width,height);
      const mobile=window.matchMedia('(max-width:650px)').matches;
      const scale=mobile?Math.min(width*.36/portrait.naturalWidth,height*.64/portrait.naturalHeight):Math.min(width*.70/portrait.naturalWidth,height*.80/portrait.naturalHeight);
      const imageW=portrait.naturalWidth*scale,imageH=portrait.naturalHeight*scale,left=mobile?width*.10:(width-imageW)/2,top=mobile?height*.82-imageH:(height-imageH)/2;
      const photoReveal=smooth(.4,.76,blend);
      if(photoReveal>.001){ctx.globalCompositeOperation='source-over';ctx.globalAlpha=photoReveal;ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.drawImage(portrait,left,top,imageW,imageH);ctx.globalAlpha=1}
      ctx.globalCompositeOperation='lighter';
      const limeBlend=smooth(.08,.56,blend),photoBlend=smooth(.38,.96,blend),tick=now*.001,radius=Math.min(width,height)*.5,tilt=.98+Math.sin(tick*.35)*.035,ct=Math.cos(tilt),st=Math.sin(tilt),lightX=-.36,lightY=.58,lightZ=.72;
      const pointer=pointerRef.current;pointer.vx*=.88;pointer.vy*=.88;
      for(const p of particles){
        // A tilted, softly deforming 3D torus with sand flowing around its surface.
        const wave=reduced?0:Math.sin(tick*.9+p.u*2.2+p.v*1.4+p.phase)*.018;
        const major=.65+Math.sin(p.u*3+tick*.3)*.022,minor=.29+wave,ring=major+minor*Math.cos(p.v);
        const sx=ring*Math.cos(p.u),sy=ring*Math.sin(p.u),sz=minor*Math.sin(p.v);
        const yaw=tick*.12,cy=Math.cos(yaw),siny=Math.sin(yaw),rx=sx*cy-sz*siny,rz=sx*siny+sz*cy;
        const roll=tick*.035,cr=Math.cos(roll),sr=Math.sin(roll),rolledX=rx*cr-sy*sr,rolledY=rx*sr+sy*cr;
        const ry=rolledY*ct-rz*st,depth=rolledY*st+rz*ct;
        const nx=Math.cos(p.u)*Math.cos(p.v),ny=Math.sin(p.u)*Math.cos(p.v),nz=Math.sin(p.v),nrx=nx*cy-nz*siny,nrz=nx*siny+nz*cy,nx2=nrx*cr-ny*sr,ny2=nrx*sr+ny*cr,normalY=ny2*ct-nrz*st,normalZ=ny2*st+nrz*ct;
        const diffuse=Math.max(0,nx2*lightX+normalY*lightY+normalZ*lightZ),specular=Math.pow(diffuse,18);
        const perspective=1+depth*.19,baseX=width/2+rolledX*radius*perspective,baseY=height/2+ry*radius*perspective;
        const dx=baseX-pointer.x,dy=baseY-pointer.y,distance=Math.hypot(dx,dy),flow=Math.exp(-(distance*distance)/(radius*radius*.035))*Math.min(10,Math.hypot(pointer.vx,pointer.vy)*.8);
        const sphereX=baseX-(dy/(distance||1))*flow,sphereY=baseY+(dx/(distance||1))*flow;
        const imageX=left+p.x*imageW,imageY=top+p.y*imageH;
        const x=sphereX+(imageX-sphereX)*blend,y=sphereY+(imageY-sphereY)*blend;
        const light=.18+diffuse*.82,base=45+light*190+specular*38,glint=p.shine>.982,gray=glint?255:base;
        const sphereR=glint?226:gray,sphereG=glint?220:gray,sphereB=glint?255:gray;
        const midR=sphereR+(199-sphereR)*limeBlend,midG=sphereG+(243-sphereG)*limeBlend,midB=sphereB+(107-sphereB)*limeBlend;
        const r=Math.round(midR+(p.r-midR)*photoBlend),g=Math.round(midG+(p.g-midG)*photoBlend),b=Math.round(midB+(p.b-midB)*photoBlend);
        const depthAlpha=.07+Math.max(0,depth)*.48,alpha=(depthAlpha+(0.76-depthAlpha)*blend)*(1-photoReveal);
        const dot=(glint?1.25:.62+light*.48)*(width/420),dotRadius=Math.max(.48,dot);
        ctx.fillStyle=`rgba(${r},${g},${b},${alpha})`;ctx.beginPath();ctx.arc(x,y,dotRadius,0,Math.PI*2);ctx.fill();
        if(glint&&blend<.85){ctx.fillStyle=`rgba(255,255,255,${alpha*.68})`;ctx.beginPath();ctx.arc(x-dotRadius*.24,y-dotRadius*.3,dotRadius*.32,0,Math.PI*2);ctx.fill()}
      }
    };
    frame=requestAnimationFrame(draw);
    return()=>{disposed=true;cancelAnimationFrame(frame);resizeObserver.disconnect()};
  },[src]);
  const update=(event)=>{if(event.pointerType!=='mouse')return;const rect=event.currentTarget.getBoundingClientRect();const x=event.clientX-rect.left,y=event.clientY-rect.top,dx=event.clientX-(rect.left+rect.width/2),dy=event.clientY-(rect.top+rect.height/2),distance=Math.hypot(dx,dy),radius=Math.min(rect.width,rect.height)*.55,pointer=pointerRef.current;pointer.vx=x-pointer.x;pointer.vy=y-pointer.y;pointer.x=x;pointer.y=y;const proximity=Math.max(0,Math.min(1,1-distance/radius));influenceRef.current=proximity*proximity*(3-2*proximity);};
  const reset=()=>{influenceRef.current=0};
  return <div className="art art--portrait" onPointerMove={update} onPointerLeave={event=>{if(event.pointerType==='mouse')reset()}}><canvas ref={canvasRef} className="art__canvas" role="img" aria-label="A portrait formed from moving sand-like particles"/><div className="art__glow"/><MobilePortraitFrame src={src}/><small>MOVE TO REVEAL<br/>CURIOUS BY NATURE</small><b>INTERACTIVE PORTRAIT</b></div>;
}
function MobilePortraitFrame({src}) {
  const [tilt,setTilt]=useState({x:0,y:0});
  const move=(event)=>{if(event.pointerType==='mouse'&&!event.buttons)return;const rect=event.currentTarget.getBoundingClientRect();setTilt({x:((event.clientX-rect.left)/rect.width-.5)*12,y:((event.clientY-rect.top)/rect.height-.5)*-12})};
  const reset=()=>setTilt({x:0,y:0});
  return <div className="mobile-portrait-frame" onPointerMove={move} onPointerLeave={reset} onPointerUp={reset} onPointerCancel={reset} style={{'--portrait-tilt-x':`${tilt.x}deg`,'--portrait-tilt-y':`${tilt.y}deg`}} aria-label="Yanaphat portrait frame, drag to tilt"><div className="mobile-portrait-frame__object"><div className="mobile-portrait-frame__mat"><img src={src} alt="Yanaphat Phongsungnoen"/><div className="mobile-portrait-frame__caption"><span>YANAPHAT</span><small>PORTRAIT&nbsp; / &nbsp;01</small></div></div><i className="mobile-portrait-frame__mark"/></div></div>;
}
function App(){
  const [lang,setLang]=useState('en'),[loading,setLoading]=useState(true),[menu,setMenu]=useState(false),[activeActivity,setActiveActivity]=useState(0),[qrOpen,setQrOpen]=useState(false); const t=content[lang];
  useEffect(()=>{const id=setTimeout(()=>setLoading(false),1450);return()=>clearTimeout(id)},[]); useEffect(()=>{document.documentElement.lang=lang},[lang]);
  useEffect(()=>{
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const nodes=[...document.querySelectorAll('.intro > .label, .about-layout, .skill-overview > .label, .skill-overview__head, .skill-category, .projects > .label, .projects__heading, .project, .journey > .label, .journey .subhead, .activity-showcase, .contact > .label, .contact__grid')];
    nodes.forEach(node=>node.classList.add('scroll-reveal'));
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>entry.target.classList.toggle('scroll-reveal--visible',entry.isIntersecting)),{threshold:.12,rootMargin:'0px 0px -7% 0px'});
    nodes.forEach(node=>observer.observe(node));
    return()=>{observer.disconnect();nodes.forEach(node=>node.classList.remove('scroll-reveal','scroll-reveal--visible'))};
  },[]);
  return <><Loader done={!loading} t={t}/><header className="topbar"><a className="wordmark" href="#home"><b>Y.</b><span>YANAPHAT <i>PHONGSUNGNOEN</i></span></a><nav className={menu?'nav nav--open':'nav'}>{t.nav.map((x,i)=><a href={['#about','#projects','#journey','#contact'][i]} key={x} onClick={()=>setMenu(false)}><small>0{i+1}</small>{x}</a>)}</nav><div className="actions"><button className="qr-trigger" type="button" onClick={()=>setQrOpen(true)} aria-label="Open QR code"><img src={publicAsset(`images/portfolio-qr.png`)} alt=""/></button><button className="language" onClick={()=>setLang(lang==='en'?'th':'en')} aria-label="Switch language"><Languages size={15}/>{lang==='en'?'TH':'EN'}</button><button className="menu" onClick={()=>setMenu(!menu)} aria-label="Toggle menu">{menu?<X/>:<Menu/>}</button></div></header>{qrOpen&&<div className="qr-modal" onClick={()=>setQrOpen(false)}><div className="qr-modal__panel" onClick={event=>event.stopPropagation()}><button type="button" className="qr-modal__close" onClick={()=>setQrOpen(false)}>×</button><img src={publicAsset(`images/portfolio-qr.png`)} alt="Scan to visit portfolio"/><small>SCAN TO VISIT · YANAPHAT</small></div></div>}
  <main><section className="hero" id="home"><div className="grid"/><div className="hero__content"><p className="eyebrow"><i/> {t.eyebrow}</p><p className="hello">{t.hello}</p><h1>YANAPHAT<br/><span>PHONGSUNGNOEN</span><sup>Portfolio ©26</sup></h1><div className="hero__skills"><div className="hero__skill-group"><small>{t.tools}</small><div className="hero__skill-pills">{['JavaScript','React.js','TypeScript','Next.js','React Native','Spring Boot','Git','Docker','Figma','Playwright','Maven'].map(x=><span key={x}>{x}</span>)}</div></div><div className="hero__skill-row"><div className="hero__skill-group"><small>{t.languages}</small><div className="hero__skill-pills"><span>Thai — Native</span><span>English — Basic</span><span>Japanese — Beginner</span></div></div><div className="hero__skill-group"><small>{lang==='en'?'OTHER SKILLS':'ทักษะอื่น ๆ'}</small><div className="hero__skill-pills"><span>Time management</span><span>Problem solving</span><span>Word</span><span>PowerPoint</span><span>Excel</span></div></div></div></div><p className="hero__intro">{t.intro}</p><div className="hero__bottom"><a href="#projects">{t.explore}<ArrowDownRight size={17}/></a><span>NAKHON RATCHASIMA, THAILAND<br/>14° 58' 44.0"N&nbsp; 102° 06' 51.0"E</span></div></div><ParticlePortrait src={publicAsset('images/yanaphat-profile.jpg')}/><div className="scroll"><i/>SCROLL TO EXPLORE</div></section>
  <section className="intro section" id="about"><div className="label"><span>01 / {t.about}</span><small>PERSONAL PROFILE</small></div><div className="about-layout"><Education t={t}/><div className="intro__body"><div><h2>{t.summary}</h2><p>{lang==='en'?'Learning by making. Growing with every project.':'ลงมือทำเพื่อเรียนรู้ เติบโตไปกับทุกโปรเจกต์'}</p></div></div></div></section>
  <section className="skill-overview section" aria-labelledby="skill-overview-title"><div className="label"><span>02 / {lang==='en'?'SKILLS & TOOLKIT':'ทักษะและเครื่องมือ'}</span><small>WHAT I WORK WITH</small></div><div className="skill-overview__head"><Code2/><h2 id="skill-overview-title">{lang==='en'?'My skills':'ทักษะของผม'}</h2></div><div className="skill-overview__grid"><article className="skill-category"><h3>{lang==='en'?'PROGRAMMING LANGUAGES':'ภาษาคอมพิวเตอร์'}</h3><div className="pills"><span>JavaScript</span><span>TypeScript</span></div></article><article className="skill-category"><h3>{lang==='en'?'FRAMEWORKS':'เฟรมเวิร์ก'}</h3><div className="pills"><span>React.js</span><span>Next.js</span><span>React Native</span><span>Spring Boot</span></div></article><article className="skill-category"><h3>{lang==='en'?'TOOLS':'เครื่องมือ'}</h3><div className="pills"><span>Git</span><span>Docker</span><span>Figma</span><span>Playwright</span><span>Maven</span></div></article><article className="skill-category"><h3>{lang==='en'?'LANGUAGES':'ภาษา'}</h3><div className="pills"><span>Thai — Native</span><span>English — Basic</span><span>Japanese — Beginner</span></div></article><article className="skill-category"><h3>{lang==='en'?'OTHER SKILLS':'ทักษะอื่น ๆ'}</h3><div className="pills"><span>Time management</span><span>Problem solving</span><span>Word</span><span>PowerPoint</span><span>Excel</span></div></article></div></section>
  <section className="projects section" id="projects"><div className="label"><span>03 / {t.projects}</span><small>2026 — SELECTED WORK</small></div><div className="projects__heading"><h2>Things I’ve<br/><i>{lang==='en'?'worked on.':'helped create.'}</i></h2><p>{t.projectSub}</p></div><div className="project-list">{projects.map(p=><article className="project" key={p.id}>{p.screenshots?<ProjectGallery images={p.screenshots} name={p.name}/>:<div className={`project__art ${p.tone}`}><div className="visual-orbit a"/><div className="visual-orbit b"/><span>{p.mark}</span><small>{p.kind.toUpperCase()}</small><b>{p.id} / 03</b></div>}<div className="project__info"><div className="project__meta"><span>{p.kind.toUpperCase()}</span><span>TEAM PROJECT · 2026</span></div><h3>{p.name}</h3><p>{lang==='en'?p.desc:p.th}</p></div></article>)}</div></section>
  <section className="journey section" id="journey"><div className="label"><span>04 / {t.journey}</span><small>GROWTH IN MOTION</small></div><div className="journey__grid"><div className="journey__activities"><div className="subhead"><h2>{t.journey}</h2></div><div className="activity-showcase"><div className="activity-stack" aria-label={lang==='en'?'Select an activity':'เลือกกิจกรรม'}>{activities.map((a,i)=><button type="button" className={`activity-card activity-card--${i+1}${i===activeActivity?' is-active':''}`} key={a.name} onClick={()=>setActiveActivity(i)} aria-label={`${lang==='en'?'Show':'แสดง'} ${a.name}`} aria-pressed={i===activeActivity}><img className="activity-card__image" src={a.image} alt=""/><span className="activity-card__caption">CERTIFICATE · {a.year}</span><span className="activity-card__hint">{i===activeActivity?'SELECTED':'VIEW ACTIVITY'} ↗</span></button>)}</div><article className="activity-detail" key={activeActivity}><div className="activity__head"><small>0{activeActivity+1} / ACTIVITY</small><small>{activities[activeActivity].year}</small></div><h3>{activities[activeActivity].name}</h3><p>{lang==='en'?activities[activeActivity].desc:activities[activeActivity].th}</p><span className="activity__type">{lang==='en'?'LEARNING THROUGH PARTICIPATION':'เรียนรู้ผ่านการลงมือทำ'}</span><div className="activity-controls"><span>{String(activeActivity+1).padStart(2,'0')} <i>/ 0{activities.length}</i></span><div>{activities.map((a,i)=><button type="button" key={a.name} onClick={()=>setActiveActivity(i)} aria-label={`${lang==='en'?'Show':'แสดง'} ${a.name}`} aria-current={i===activeActivity?'true':undefined}/>)}</div></div></article></div></div></div></section>
  <section className="contact section" id="contact"><div className="label"><span>05 / CONTACT</span><small>OPEN TO WHAT’S NEXT</small></div><div className="contact__grid"><div><p className="eyebrow"><i/>{lang==='en'?'SAY HELLO':'ทักทายกันได้ครับ'}</p><h2>{t.contact}</h2><p>{t.contactText}</p></div><div className="contact__links"><a href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=yanaphat.boom%40gmail.com" target="_blank" rel="noreferrer"><i><AtSign/></i><span><small>EMAIL</small>{t.email}</span><ArrowUpRight/></a><a href="tel:+66653264069"><i><Phone/></i><span><small>PHONE</small>{t.call}</span><ArrowUpRight/></a></div></div></section></main><footer><a href="#home">Y.</a><span>© 2026 YANAPHAT PHONGSUNGNOEN</span><span>{t.footer}</span><a href="#home">{t.top}<ArrowDown size={13}/></a></footer></>;
}
createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
