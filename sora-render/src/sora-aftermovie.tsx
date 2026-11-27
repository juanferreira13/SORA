import React from 'react';
import {
  AbsoluteFill,
  Img,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

const ivory = '#f2eee7';
const lavender = '#c8c9e9';
const muted = 'rgba(242,238,231,.66)';

const Grain: React.FC = () => (
  <AbsoluteFill style={{pointerEvents: 'none', opacity: 0.1, mixBlendMode: 'soft-light'}}>
    <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="3" stitchTiles="stitch"/></filter>
      <rect width="100%" height="100%" filter="url(#n)" opacity=".23"/>
    </svg>
  </AbsoluteFill>
);

const Sky: React.FC<{dark?: boolean}> = ({dark = true}) => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const scale = interpolate(frame, [0, 360], [1.04, 1.17], {extrapolateRight: 'clamp'});
  const x = interpolate(frame, [0, 360], [52, 48], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#101317'}}>
      <Img src={staticFile('sora-sky-reference.png')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: `${x}% 60%`, transform: `scale(${scale})`}} />
      <AbsoluteFill style={{background: dark ? 'linear-gradient(90deg,rgba(7,10,14,.82),rgba(7,10,14,.26) 58%,rgba(7,10,14,.36)),linear-gradient(0deg,rgba(5,7,9,.92),transparent 55%,rgba(5,7,9,.36))' : 'linear-gradient(90deg,rgba(7,10,14,.74),rgba(7,10,14,.18) 65%,rgba(7,10,14,.24)),linear-gradient(0deg,rgba(5,7,9,.88),transparent 58%,rgba(5,7,9,.28)'}} />
      <svg viewBox={`0 0 ${width} ${height}`} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.16}}>
        <defs><radialGradient id="glow"><stop stopColor="#d7cbb5" stopOpacity=".28"/><stop offset="1" stopColor="#d7cbb5" stopOpacity="0"/></radialGradient></defs>
        <ellipse cx="690" cy="510" rx="610" ry="520" fill="url(#glow)" />
      </svg>
    </AbsoluteFill>
  );
};

const Metadata: React.FC<{right: string}> = ({right}) => (
  <div style={{position: 'absolute', left: 76, right: 76, top: 48, display: 'flex', justifyContent: 'space-between', fontFamily: 'Arial,sans-serif', fontSize: 15, letterSpacing: '.16em', fontWeight: 600, color: ivory, textTransform: 'uppercase'}}>
    <span>SORA / UX·UI / DESIGN DIGITAL</span><span>BRASIL · 2026</span><span>{right}</span>
  </div>
);

const Eyebrow: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 15, color: ivory, fontFamily: 'Arial,sans-serif', fontSize: 15, letterSpacing: '.18em', fontWeight: 600, textTransform: 'uppercase'}}>
    <span style={{width: 38, height: 1, background: lavender}} />{children}
  </div>
);

const Dashboard: React.FC<{frame: number}> = ({frame}) => {
  const bars = [32, 47, 39, 61, 52, 78, 66, 92];
  return <div style={{width: 670, padding: 27, border: '1px solid rgba(242,238,231,.28)', borderRadius: 20, background: 'rgba(14,17,22,.76)', boxShadow: '0 35px 100px #0008', backdropFilter: 'blur(14px)', color: ivory, fontFamily: 'Arial,sans-serif'}}>
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #ffffff1d', paddingBottom: 21}}><div><div style={{fontSize: 12, letterSpacing: '.16em', color: muted}}>VISÃO GERAL</div><div style={{fontSize: 27, marginTop: 7}}>Desempenho operacional</div></div><div style={{padding: '9px 13px', border: '1px solid #ffffff25', borderRadius: 99, fontSize: 12}}>Últimos 30 dias</div></div>
    <div style={{display: 'flex', gap: 14, marginTop: 22}}>{[['Receita','R$ 284,6k','+18,4%'],['Conversão','8,42%','+2,1%'],['Pedidos','1.284','+12,8%']].map(([a,b,c])=><div key={a} style={{flex: 1, padding: 17, border: '1px solid #ffffff19', borderRadius: 13, background: '#ffffff06'}}><div style={{fontSize: 12, color: muted}}>{a}</div><div style={{fontSize: 24, margin: '12px 0 6px'}}>{b}</div><div style={{fontSize: 11, color: '#c4d4cb'}}>{c} no período</div></div>)}</div>
    <div style={{display: 'flex', alignItems: 'end', height: 142, gap: 18, padding: '24px 18px 0', marginTop: 19, border: '1px solid #ffffff19', borderRadius: 13, background: 'linear-gradient(180deg,#ffffff08,#ffffff02)'}}>{bars.map((h, i) => <div key={i} style={{height: `${h * interpolate(frame, [0, 50], [0.45, 1], {extrapolateRight: 'clamp'})}%`, flex: 1, borderRadius: '5px 5px 0 0', background: `linear-gradient(180deg,${i > 4 ? lavender : '#e7dfd1'},#797f99)`, opacity: .87}} />)}</div>
    <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 18, fontSize: 11, color: muted}}><span>JAN</span><span>FEV</span><span>MAR</span><span>ABR</span><span>MAI</span><span>JUN</span><span>JUL</span></div>
  </div>;
};

const BrowserCard: React.FC = () => <div style={{width: 680, height: 435, border: '1px solid rgba(242,238,231,.26)', borderRadius: 18, background: '#e8e2d9', color: '#17191f', overflow: 'hidden', boxShadow: '0 35px 100px #0008', fontFamily: 'Arial,sans-serif'}}>
  <div style={{height: 35, padding: '0 15px', display: 'flex', alignItems: 'center', gap: 7, background: '#f6f3ed', borderBottom: '1px solid #d6d2ca'}}><i/><i/><i/><span style={{marginLeft: 12, fontSize: 10, color: '#777'}}>projeto.sora.studio</span></div>
  <div style={{height: 400, position: 'relative', padding: 27, background: 'linear-gradient(135deg,#ddd8d2,#efede8 56%,#c5c5d8)'}}>
    <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 11, letterSpacing: '.1em'}}><b>ARCO / ARQUITETURA</b><span>PROJETOS　 SOBRE　 CONTATO</span></div>
    <div style={{position: 'absolute', left: 30, top: 112, fontSize: 45, lineHeight: .98, fontWeight: 700, letterSpacing: '-.06em'}}>Espaços que<br/><span style={{color: '#787b9d'}}>respiram.</span></div>
    <div style={{position: 'absolute', left: 33, top: 235, fontSize: 12, color: '#53545b', lineHeight: 1.6}}>Arquitetura contemporânea em harmonia<br/>com a paisagem e o tempo.</div>
    <div style={{position: 'absolute', right: 29, top: 62, width: 220, height: 294, borderRadius: '46% 46% 6px 6px', background: 'linear-gradient(160deg,#aba79d,#7d7c79 50%,#52545a)', overflow: 'hidden'}}><div style={{position:'absolute',inset:'40% 0 0',background:'linear-gradient(130deg,#858681,#33383d)'}}/><div style={{position:'absolute',left:'22%',top:'35%',width:'56%',height:'60%',border:'1px solid #e8e2d966'}}/></div>
  </div>
</div>;

const SceneOne: React.FC = () => {
  const f = useCurrentFrame();
  const enter = interpolate(f, [0, 28], [80, 0], {extrapolateRight: 'clamp'});
  const opacity = interpolate(f, [0, 24], [0, 1], {extrapolateRight: 'clamp'});
  return <AbsoluteFill style={{justifyContent: 'center', padding: '0 102px', opacity}}>
    <Eyebrow>Seek order. Resist anything.</Eyebrow>
    <div style={{marginTop: 29, fontFamily: 'Arial,sans-serif', fontSize: 112, fontWeight: 700, lineHeight: .94, letterSpacing: '-.075em', color: ivory, transform: `translateY(${enter}px)`}}>DESIGN QUE<br/><span style={{color: lavender}}>DÁ DIREÇÃO.</span></div>
    <p style={{fontFamily: 'Arial,sans-serif', fontSize: 25, lineHeight: 1.55, maxWidth: 650, color: 'rgba(242,238,231,.82)', marginTop: 28}}>Interfaces claras para ideias que merecem ganhar vida.</p>
    <div style={{position: 'absolute', right: 120, top: 260, width: 180, height: 180, border: '1px solid #e7dfd177', borderRadius: '50%', transform: `rotate(${f * .12}deg) scale(${interpolate(f,[0,120],[.72,1],{extrapolateRight:'clamp'})})`}}><div style={{position:'absolute',inset:18,border:'1px solid #c8c9e988',borderRadius:'50%'}}/><div style={{position:'absolute',inset:39,border:'1px solid #f2eee744',borderRadius:'50%'}}/><div style={{position:'absolute',inset:0,display:'grid',placeItems:'center',fontFamily:'Arial,sans-serif',fontWeight:800,fontSize:96,color:ivory}}>S</div></div>
  </AbsoluteFill>;
};

const SceneTwo: React.FC = () => {
  const f = useCurrentFrame();
  const y = interpolate(f, [0, 30], [70, 0], {extrapolateRight: 'clamp'});
  const op = interpolate(f, [0, 24], [0, 1], {extrapolateRight: 'clamp'});
  return <AbsoluteFill style={{padding: '174px 98px 90px', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', opacity: op}}>
    <div style={{maxWidth: 690, transform: `translateY(${y}px)`}}><Eyebrow>Dados em foco</Eyebrow><div style={{fontFamily:'Arial,sans-serif',fontSize:76,lineHeight:.98,fontWeight:700,letterSpacing:'-.07em',color:ivory,marginTop:25}}>DASHBOARDS<br/><span style={{color:lavender}}>COM CLAREZA.</span></div><p style={{fontFamily:'Arial,sans-serif',fontSize:22,lineHeight:1.55,color:muted,maxWidth:490,marginTop:22}}>Informação organizada para apoiar decisões melhores.</p><div style={{marginTop:34,fontFamily:'Arial,sans-serif',fontSize:13,letterSpacing:'.14em',color:ivory}}>UX/UI　·　DATA VISUALIZATION</div></div>
    <div style={{transform:`translateY(${y}px) rotate(-2deg)`}}><Dashboard frame={f}/></div>
  </AbsoluteFill>;
};

const SceneThree: React.FC = () => {
  const f = useCurrentFrame();
  const x = interpolate(f, [0, 30], [90, 0], {extrapolateRight: 'clamp'});
  const op = interpolate(f, [0, 24], [0, 1], {extrapolateRight: 'clamp'});
  return <AbsoluteFill style={{padding:'170px 100px 80px',display:'flex',flexDirection:'row',alignItems:'center',justifyContent:'space-between',opacity:op}}>
    <div style={{transform:`translateX(${-x}px) rotate(2deg)`}}><BrowserCard/></div>
    <div style={{width: 650, paddingLeft: 30, transform:`translateX(${x}px)`}}><Eyebrow>Presença digital</Eyebrow><div style={{fontFamily:'Arial,sans-serif',fontSize:75,lineHeight:.98,fontWeight:700,letterSpacing:'-.07em',color:ivory,marginTop:25}}>HERO PAGES<br/><span style={{color:lavender}}>QUE CONVIDAM.</span></div><p style={{fontFamily:'Arial,sans-serif',fontSize:22,lineHeight:1.55,color:muted,maxWidth:490,marginTop:22}}>Páginas de apresentação e conversão com personalidade e propósito.</p><div style={{marginTop:34,fontFamily:'Arial,sans-serif',fontSize:13,letterSpacing:'.14em',color:ivory}}>ESTRATÉGIA　·　DESIGN　·　FRAMER</div></div>
  </AbsoluteFill>;
};

const SceneFour: React.FC = () => {
  const f = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const scale = interpolate(f,[0,70],[.72,1],{extrapolateRight:'clamp'});
  return <AbsoluteFill style={{alignItems:'center',justifyContent:'center',textAlign:'center'}}>
    <svg viewBox={`0 0 ${width} ${height}`} style={{position:'absolute',inset:0,width:'100%',height:'100%'}}><ellipse cx="960" cy="510" rx={230+f*2.2} ry={115+f*1.2} fill="none" stroke="#ddd8cc55" strokeWidth="1" transform={`rotate(-22 960 510)`}/><ellipse cx="960" cy="510" rx={195+f*1.8} ry={92+f} fill="none" stroke="#c8c9e966" strokeWidth="1" transform={`rotate(20 960 510)`}/></svg>
    <div style={{transform:`scale(${scale})`,position:'relative'}}><div style={{fontFamily:'Arial,sans-serif',fontSize:134,fontWeight:700,letterSpacing:'.13em',color:ivory}}>SORA</div><div style={{fontFamily:'Arial,sans-serif',fontSize:18,letterSpacing:'.42em',color:muted,marginTop:16}}>SEEK ORDER · RESIST ANYTHING</div></div>
    <div style={{position:'absolute',bottom:88,fontFamily:'Arial,sans-serif',fontSize:16,letterSpacing:'.17em',color:ivory}}>DASHBOARDS　·　PÁGINAS　·　SOLUÇÕES DE DESIGN</div>
  </AbsoluteFill>;
};

export const SoraAftermovie: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const fadeOut = interpolate(frame,[durationInFrames-18,durationInFrames],[1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  return <AbsoluteFill style={{backgroundColor:'#101317',color:ivory,opacity:fadeOut,fontFamily:'Arial,sans-serif'}}>
    <Sky/>
    <Metadata right="UX·UI · DIGITAL PRODUCT"/>
    <Sequence from={0} durationInFrames={96}><SceneOne/></Sequence>
    <Sequence from={90} durationInFrames={105}><SceneTwo/></Sequence>
    <Sequence from={186} durationInFrames={105}><SceneThree/></Sequence>
    <Sequence from={282} durationInFrames={78}><SceneFour/></Sequence>
    <div style={{position:'absolute',right:75,bottom:45,fontSize:12,letterSpacing:'.22em',color:'rgba(242,238,231,.6)'}}>BRASIL · EST. SORA</div>
    <Grain/>
  </AbsoluteFill>;
};
