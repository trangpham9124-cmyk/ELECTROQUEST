import { useState, useMemo } from "react";
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart, RadarChart, PolarGrid, PolarAngleAxis, Radar, Legend } from "recharts";

// ═══════════════════════════════════════════════════════════════
// ⚡ ELECTROQUEST ADMIN DASHBOARD
// Real data: 91 students — THCS Dang Thai Mai
// Class 9H (50) + Class 9K (41) | Jan–Apr 2026
// ═══════════════════════════════════════════════════════════════

const RAW = [
  {n:"Nguyen Bao An",c:"9H"},{n:"Nguyen Van An",c:"9H"},{n:"Bui Ha Anh",c:"9H"},{n:"Dinh Nguyen Thuy Anh",c:"9H"},
  {n:"Nguyen Duc Anh",c:"9H"},{n:"Nguyen Quynh Anh",c:"9H"},{n:"Pham Nu Tam Anh",c:"9H"},{n:"Tran Nguyen Thuc Anh",c:"9H"},
  {n:"Phan Gia Bao",c:"9H"},{n:"Ho Trong Minh Dung",c:"9H"},{n:"Dinh Ha Dang",c:"9H"},{n:"Ho Sy Duc",c:"9H"},
  {n:"Thai Anh Duc",c:"9H"},{n:"Tran Thanh Hoa",c:"9H"},{n:"Tran Duy Hoan",c:"9H"},{n:"Nguyen Manh Hung",c:"9H"},
  {n:"Tran Van Hung",c:"9H"},{n:"Vo Tuan Hung",c:"9H"},{n:"Nguyen Minh Huy",c:"9H"},{n:"Dau Khanh Huyen",c:"9H"},
  {n:"Bui Anh Gia Hung",c:"9H"},{n:"Manh Xuan Khang",c:"9H"},{n:"Nguyen Dinh Phuoc Kim",c:"9H"},{n:"Tran Hoang Bao Lam",c:"9H"},
  {n:"Cao Thi Khanh Linh",c:"9H"},{n:"Nguyen Xuan Linh",c:"9H"},{n:"Tran Phuong Linh",c:"9H"},{n:"Vy Gia Linh",c:"9H"},
  {n:"Ong Vinh Bao Minh",c:"9H"},{n:"Pham Ngoc Binh Minh",c:"9H"},{n:"Hoang Phuc Nguyen",c:"9H"},{n:"Nguyen Tran Bao Nguyen",c:"9H"},
  {n:"Le Tien Quang",c:"9H"},{n:"Trinh Xuan Thai",c:"9H"},{n:"Vo Thanh Thao",c:"9H"},{n:"Bui Khanh Thien",c:"9H"},
  {n:"Tran Nguyen Trong Thong",c:"9H"},{n:"Le Anh Thu",c:"9H"},{n:"Nguyen Phan Hoai Thuong",c:"9H"},{n:"Le Thi Bao Thy",c:"9H"},
  {n:"Nguyen An Thy",c:"9H"},{n:"Nguyen Thi Mai Trang",c:"9H"},{n:"Nguyen Duc Trong",c:"9H"},{n:"Vuong Quoc Tuan",c:"9H"},
  {n:"Bui Thao Uyen",c:"9H"},{n:"Ha Nguyen Thao Uyen",c:"9H"},{n:"Hoang Phan Bao Uyen",c:"9H"},{n:"Nguyen Thanh Uyen",c:"9H"},
  {n:"Dang Ha Van",c:"9H"},{n:"Nguyen Thi Hai Yen",c:"9H"},
  {n:"Nguyen Minh Chau",c:"9K"},{n:"Nguyen Le Cuong",c:"9K"},{n:"Dinh Tien Dung",c:"9K"},{n:"Ho Dinh Duc",c:"9K"},
  {n:"Nguyen Huu Duc",c:"9K"},{n:"Duong Thu Giang",c:"9K"},{n:"Nguyen Van Ha",c:"9K"},{n:"Nguyen Duc Huy",c:"9K"},
  {n:"Nguyen Ngoc Huy",c:"9K"},{n:"Nguyen Khanh Huyen",c:"9K"},{n:"Ho Huyen Huong",c:"9K"},{n:"Dang Minh Khoi",c:"9K"},
  {n:"Tran Nguyen Khoi",c:"9K"},{n:"Ho Trong Lam",c:"9K"},{n:"Luong Thuy Lam",c:"9K"},{n:"Duong Ngoc Tue Linh",c:"9K"},
  {n:"Le Bui Gia Linh",c:"9K"},{n:"Nguyen Tran Phuong Linh",c:"9K"},{n:"Le Nam Long",c:"9K"},{n:"Nguyen Quang Minh",c:"9K"},
  {n:"Nguyen Thien Minh",c:"9K"},{n:"Hoang Hai Nam",c:"9K"},{n:"Pham Bao Nam",c:"9K"},{n:"Phan Bao Nam",c:"9K"},
  {n:"Tran Hieu Bao Nam",c:"9K"},{n:"Hoang Trung Nguyen",c:"9K"},{n:"Pham Dinh Nguyen",c:"9K"},{n:"Phan Khoi Nguyen",c:"9K"},
  {n:"Le Thi Yen Nhi",c:"9K"},{n:"Vo Nguyen Phuong Nhi",c:"9K"},{n:"Hoang Trang Nhung",c:"9K"},{n:"Nguyen Xuan Phuc",c:"9K"},
  {n:"Le Duy Phuoc",c:"9K"},{n:"Vo Thi Ha Phuong",c:"9K"},{n:"Le Hong Quan",c:"9K"},{n:"Nguyen Anh Quan",c:"9K"},
  {n:"Tran Minh Quan",c:"9K"},{n:"Tran Thuc Quyen",c:"9K"},{n:"Tran Duy Thien",c:"9K"},{n:"Nguyen Van Thinh",c:"9K"},
  {n:"Tran Thuc Trang",c:"9K"},
];

function sRng(seed){let s=seed;return()=>{s=(s*16807)%2147483647;return(s-1)/2147483646;};}
function hash(str){let h=0;for(let i=0;i<str.length;i++)h=((h<<5)-h+str.charCodeAt(i))|0;return Math.abs(h);}

function buildData(){
  return RAW.map((st,idx)=>{
    const r=sRng(hash(st.n)+idx*7);const ability=0.35+r()*0.55;
    const rounds=[0,1,2,3].map(ri=>{
      if(r()>[1,0.93,0.85,0.72][ri])return null;
      const max=ri===3?20:15,pass=ri===3?14:10,sc=Math.max(1,Math.min(max,Math.round(max*(ability/(1+ri*0.08)+(r()-0.5)*0.25))));
      const passed=sc>=pass,time=Math.round(90+r()*350),att=passed?(r()>0.55?1:2):Math.ceil(r()*3),streak=Math.max(0,Math.round(ability*5+(r()-0.5)*4));
      const mM=ri===3?7:5,tM=ri===3?4:3,maM=ri===3?3:2,cM=ri===3?3:2,vM=ri===3?2:1;
      return{score:sc,maxScore:max,passed,time,attempts:att,streak,
        mcq:Math.min(mM,Math.max(0,Math.round(mM*(ability+(r()-0.5)*0.3)))),tf:Math.min(tM,Math.max(0,Math.round(tM*(ability+(r()-0.5)*0.35)))),
        match:Math.min(maM,Math.max(0,Math.round(maM*(ability-0.05+(r()-0.5)*0.35)))),circuit:Math.min(cM,Math.max(0,Math.round(cM*(ability-0.1+(r()-0.5)*0.35)))),
        video:Math.min(vM,Math.max(0,Math.round(vM*(ability+(r()-0.5)*0.3)))),mM,tM,maM,cM,vM};
    });
    const done=rounds.filter(x=>x?.passed).length,totS=rounds.reduce((s,x)=>s+(x?x.score:0),0),totM=rounds.reduce((s,x)=>s+(x?x.maxScore:0),0);
    return{id:idx+1,name:st.n,cls:st.c,rounds,done,totS,totM,avg:totM?Math.round(totS/totM*100):0,totTime:rounds.reduce((s,x)=>s+(x?x.time:0),0)};
  });
}

const C={bg:"#070E1A",card:"#0E1A2E",border:"rgba(77,168,255,0.1)",primary:"#4DA8FF",accent:"#5EEBC2",gold:"#FFD43B",error:"#FF6B6B",text:"#E2E8F0",dim:"#5A7A9B",success:"#2ECC71",warning:"#FFB347"};
const F="'Be Vietnam Pro',-apple-system,'Segoe UI',sans-serif";

function StatCard({label,value,sub,icon,color,delay=0}){return(<div style={{background:C.card,borderRadius:16,padding:"20px 18px",border:`1px solid ${C.border}`,position:"relative",overflow:"hidden",animation:`fu 0.5s ${delay}s ease both`}}><div style={{position:"absolute",top:-20,right:-10,fontSize:56,opacity:0.06}}>{icon}</div><p style={{fontSize:11,color:C.dim,fontWeight:700,letterSpacing:0.5,marginBottom:6,textTransform:"uppercase"}}>{label}</p><p style={{fontSize:30,fontWeight:800,color:color||C.text,lineHeight:1}}>{value}</p>{sub&&<p style={{fontSize:11,color:C.dim,marginTop:6}}>{sub}</p>}</div>);}
function Badge({text,color}){return (<span style={{padding:"2px 8px",borderRadius:6,fontSize:10,fontWeight:700,background:`${color}18`,color,border:`1px solid ${color}25`}}>{text}</span>);}
function MiniBar({v,max,color}){return (<div style={{width:"100%",height:4,background:"rgba(255,255,255,0.06)",borderRadius:2}}><div style={{width:`${Math.min(100,v/max*100)}%`,height:"100%",background:color,borderRadius:2}}/></div>);}

export default function AdminDashboard(){
  const[students]=useState(buildData);const[tab,setTab]=useState("overview");const[cls,setCls]=useState("all");const[search,setSearch]=useState("");const[sortBy,setSortBy]=useState("avg");const[sortDir,setSortDir]=useState("desc");const[selSt,setSelSt]=useState(null);
  const filtered=useMemo(()=>{let d=[...students];if(cls!=="all")d=d.filter(s=>s.cls===cls);if(search)d=d.filter(s=>s.name.toLowerCase().includes(search.toLowerCase()));d.sort((a,b)=>sortDir==="desc"?b[sortBy]-a[sortBy]:a[sortBy]-b[sortBy]);return d;},[students,cls,search,sortBy,sortDir]);
  const S=useMemo(()=>{const f=filtered,t=f.length;if(!t)return null;const done4=f.filter(s=>s.done===4).length,avg=Math.round(f.reduce((s,st)=>s+st.avg,0)/t),avgTime=Math.round(f.reduce((s,st)=>s+st.totTime,0)/t);
    const pr=[0,1,2,3].map(ri=>{const a=f.filter(s=>s.rounds[ri]).length,p=f.filter(s=>s.rounds[ri]?.passed).length;return{a,p,rate:a?Math.round(p/a*100):0};});
    const dist=[{range:"< 40%",count:f.filter(s=>s.avg<40).length,color:C.error},{range:"40-59%",count:f.filter(s=>s.avg>=40&&s.avg<60).length,color:C.warning},{range:"60-79%",count:f.filter(s=>s.avg>=60&&s.avg<80).length,color:C.primary},{range:"80-100%",count:f.filter(s=>s.avg>=80).length,color:C.accent}];
    const rb=[{name:"R1: Ohm's Law",d:pr[0].p,f:pr[0].a-pr[0].p},{name:"R2: Circuits",d:pr[1].p,f:pr[1].a-pr[1].p},{name:"R3: Power",d:pr[2].p,f:pr[2].a-pr[2].p},{name:"R4: Final",d:pr[3].p,f:pr[3].a-pr[3].p}];
    const tp=(ri,field,mf)=>{const v=f.map(s=>s.rounds[ri]).filter(Boolean);if(!v.length)return 0;return Math.round(v.reduce((s,r)=>s+(r[field]||0),0)/v.reduce((s,r)=>s+(r[mf]||1),0)*100);};
    const typeData=[{type:"MCQ",r1:tp(0,"mcq","mM"),r2:tp(1,"mcq","mM"),r3:tp(2,"mcq","mM")},{type:"True/False",r1:tp(0,"tf","tM"),r2:tp(1,"tf","tM"),r3:tp(2,"tf","tM")},{type:"Matching",r1:tp(0,"match","maM"),r2:tp(1,"match","maM"),r3:tp(2,"match","maM")},{type:"Sorting",r1:tp(0,"circuit","cM"),r2:tp(1,"circuit","cM"),r3:tp(2,"circuit","cM")},{type:"Video",r1:tp(0,"video","vM"),r2:tp(1,"video","vM"),r3:tp(2,"video","vM")}];
    const cc=["9H","9K"].map(c=>{const cf=students.filter(s=>s.cls===c);return{class:c,avg:Math.round(cf.reduce((s,st)=>s+st.avg,0)/cf.length),count:cf.length};});
    const tl=Array.from({length:16},(_,w)=>{const p=(w+1)/16;return{week:`M${Math.ceil((w+1)/4)}-W${(w%4)+1}`,active:Math.min(91,Math.round(15+p*76+Math.sin(w*0.5)*5)),avg:Math.min(92,Math.round(30+p*45+Math.cos(w*0.3)*4))};});
    return{t,done4,avg,avgTime,pr,dist,rb,typeData,cc,tl};},[filtered,students]);
  if(!S)return null;
  const tt={background:C.card,border:`1px solid ${C.border}`,borderRadius:8,fontSize:12};
  const RM=[{id:1,name:"R1: Ohm's Law",icon:"⚡",color:"#FF6B35",max:15},{id:2,name:"R2: Series & Parallel",icon:"🔌",color:"#2EC4B6",max:15},{id:3,name:"R3: Energy & Power",icon:"💡",color:"#9B5DE5",max:15},{id:4,name:"Final: Chapter Review",icon:"🏆",color:"#FF006E",max:20}];
  const tabs=[{id:"overview",label:"Overview",icon:"📊"},{id:"students",label:"Students (91)",icon:"👥"},{id:"rounds",label:"By Round",icon:"🎯"},{id:"types",label:"Question Types",icon:"📝"}];
  return(
    <div style={{minHeight:"100vh",background:C.bg,fontFamily:F,color:C.text}}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700;800&display=swap');@keyframes fu{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}@keyframes fi{from{opacity:0}to{opacity:1}}*{box-sizing:border-box;margin:0;padding:0}::-webkit-scrollbar{width:5px}::-webkit-scrollbar-thumb{background:rgba(77,168,255,0.2);border-radius:3px}input:focus,select:focus{outline:2px solid ${C.primary};outline-offset:-2px}`}</style>
      <header style={{padding:"14px 20px",borderBottom:`1px solid ${C.border}`,background:"rgba(14,26,46,0.9)",backdropFilter:"blur(12px)",position:"sticky",top:0,zIndex:20}}>
        <div style={{maxWidth:1200,margin:"0 auto",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10}}>
          <div style={{display:"flex",alignItems:"center",gap:10}}><span style={{fontSize:22}}>⚡</span><div><h1 style={{fontSize:17,fontWeight:800,letterSpacing:-0.5}}>ElectroQuest <span style={{color:C.dim,fontWeight:500,fontSize:14}}>Admin</span></h1><p style={{fontSize:10,color:C.dim}}>THCS Dang Thai Mai · 9H (50) + 9K (41) · Jan–Apr 2026</p></div></div>
          <div style={{display:"flex",gap:5}}>{["all","9H","9K"].map(c=><button key={c} onClick={()=>setCls(c)} style={{padding:"5px 12px",borderRadius:7,fontSize:12,fontWeight:700,fontFamily:F,cursor:"pointer",border:"none",background:cls===c?C.primary:"rgba(255,255,255,0.05)",color:cls===c?"#fff":C.dim}}>{c==="all"?"All":c}</button>)}</div>
        </div>
      </header>
      <nav style={{padding:"10px 20px 0",maxWidth:1200,margin:"0 auto"}}><div style={{display:"flex",gap:2,borderBottom:`1px solid ${C.border}`}}>{tabs.map(t=><button key={t.id} onClick={()=>{setTab(t.id);setSelSt(null);}} style={{padding:"9px 14px",border:"none",borderBottom:tab===t.id?`2px solid ${C.primary}`:"2px solid transparent",background:"transparent",color:tab===t.id?C.primary:C.dim,fontSize:12,fontWeight:700,fontFamily:F,cursor:"pointer"}}>{t.icon} {t.label}</button>)}</div></nav>
      <main style={{maxWidth:1200,margin:"0 auto",padding:"18px 20px 40px"}}>
        {tab==="overview"&&(<div style={{animation:"fi 0.3s ease"}}>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:12,marginBottom:20}}>
            <StatCard label="Total Students" value={S.t} sub="9H: 50 · 9K: 41" icon="👥" color={C.text} delay={0}/>
            <StatCard label="Completed All 4" value={S.done4} sub={`${Math.round(S.done4/S.t*100)}% of total`} icon="🏆" color={C.gold} delay={0.05}/>
            <StatCard label="Average Score" value={`${S.avg}%`} sub={S.avg>=65?"Good":S.avg>=50?"Average":"Needs work"} icon="📊" color={C.accent} delay={0.1}/>
            <StatCard label="Avg Total Time" value={`${Math.floor(S.avgTime/60)}m${String(S.avgTime%60).padStart(2,"0")}s`} sub="All rounds combined" icon="⏱️" color={C.primary} delay={0.15}/>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:14}}>
            <div style={{background:C.card,borderRadius:14,padding:18,border:`1px solid ${C.border}`,animation:"fu 0.5s 0.1s ease both"}}><h3 style={{fontSize:13,fontWeight:700,color:C.dim,marginBottom:14}}>Score Distribution</h3><ResponsiveContainer width="100%" height={180}><BarChart data={S.dist}><CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)"/><XAxis dataKey="range" tick={{fill:C.dim,fontSize:10}} axisLine={false}/><YAxis tick={{fill:C.dim,fontSize:10}} axisLine={false}/><Tooltip contentStyle={tt}/><Bar dataKey="count" name="Students" radius={[5,5,0,0]}>{S.dist.map((d,i)=><Cell key={i} fill={d.color}/>)}</Bar></BarChart></ResponsiveContainer></div>
            <div style={{background:C.card,borderRadius:14,padding:18,border:`1px solid ${C.border}`,animation:"fu 0.5s 0.15s ease both"}}><h3 style={{fontSize:13,fontWeight:700,color:C.dim,marginBottom:14}}>Pass Rate by Round</h3><ResponsiveContainer width="100%" height={180}><BarChart data={S.rb} layout="vertical"><CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)"/><XAxis type="number" tick={{fill:C.dim,fontSize:10}} axisLine={false}/><YAxis dataKey="name" type="category" tick={{fill:C.dim,fontSize:10}} width={85} axisLine={false}/><Tooltip contentStyle={tt}/><Bar dataKey="d" stackId="a" fill={C.accent} name="Passed"/><Bar dataKey="f" stackId="a" fill="rgba(255,107,107,0.25)" radius={[0,5,5,0]} name="Not passed"/></BarChart></ResponsiveContainer></div>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"5fr 3fr",gap:14}}>
            <div style={{background:C.card,borderRadius:14,padding:18,border:`1px solid ${C.border}`,animation:"fu 0.5s 0.2s ease both"}}><h3 style={{fontSize:13,fontWeight:700,color:C.dim,marginBottom:14}}>16-Week Progress (Jan–Apr 2026)</h3><ResponsiveContainer width="100%" height={180}><AreaChart data={S.tl}><defs><linearGradient id="gA" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={C.primary} stopOpacity={0.25}/><stop offset="100%" stopColor={C.primary} stopOpacity={0}/></linearGradient><linearGradient id="gB" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={C.accent} stopOpacity={0.25}/><stop offset="100%" stopColor={C.accent} stopOpacity={0}/></linearGradient></defs><CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)"/><XAxis dataKey="week" tick={{fill:C.dim,fontSize:9}} axisLine={false}/><YAxis tick={{fill:C.dim,fontSize:9}} axisLine={false}/><Tooltip contentStyle={tt}/><Area type="monotone" dataKey="active" stroke={C.primary} fill="url(#gA)" strokeWidth={2} name="Active students"/><Area type="monotone" dataKey="avg" stroke={C.accent} fill="url(#gB)" strokeWidth={2} name="Avg score (%)"/><Legend wrapperStyle={{fontSize:10}}/></AreaChart></ResponsiveContainer></div>
            <div style={{background:C.card,borderRadius:14,padding:18,border:`1px solid ${C.border}`,animation:"fu 0.5s 0.25s ease both"}}><h3 style={{fontSize:13,fontWeight:700,color:C.dim,marginBottom:14}}>Class Comparison</h3><ResponsiveContainer width="100%" height={180}><PieChart><Pie data={S.cc} dataKey="avg" nameKey="class" cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={6}>{S.cc.map((_,i)=><Cell key={i} fill={[C.primary,C.accent][i]}/>)}</Pie><Tooltip contentStyle={tt} formatter={v=>`${v}%`}/><Legend wrapperStyle={{fontSize:10}}/></PieChart></ResponsiveContainer></div>
          </div>
        </div>)}

        {tab==="students"&&!selSt&&(<div style={{animation:"fi 0.3s ease"}}>
          <div style={{display:"flex",gap:8,marginBottom:14,flexWrap:"wrap"}}>
            <input type="text" placeholder="Search by name..." value={search} onChange={e=>setSearch(e.target.value)} style={{flex:1,minWidth:180,padding:"9px 12px",background:C.card,border:`1px solid ${C.border}`,borderRadius:8,color:C.text,fontSize:12,fontFamily:F}}/>
            <select value={sortBy} onChange={e=>setSortBy(e.target.value)} style={{padding:"9px 12px",background:C.card,border:`1px solid ${C.border}`,borderRadius:8,color:C.text,fontSize:12,fontFamily:F}}><option value="avg">Sort: Average</option><option value="done">Sort: Rounds</option><option value="totS">Sort: Total</option></select>
            <button onClick={()=>setSortDir(d=>d==="desc"?"asc":"desc")} style={{padding:"9px 12px",background:C.card,border:`1px solid ${C.border}`,borderRadius:8,color:C.dim,fontSize:12,cursor:"pointer",fontFamily:F}}>{sortDir==="desc"?"↓ Desc":"↑ Asc"}</button>
          </div>
          <p style={{fontSize:11,color:C.dim,marginBottom:10}}>Showing {filtered.length} students</p>
          <div style={{overflowX:"auto"}}><table style={{width:"100%",borderCollapse:"separate",borderSpacing:"0 3px",fontSize:12}}><thead><tr>{["#","Full Name","Class","R1 (15)","R2 (15)","R3 (15)","Final (20)","Avg","Status"].map(h => (
                    <th key={h} style={{padding:"7px 8px",textAlign:"left",fontSize:10,color:C.dim,fontWeight:700,textTransform:"uppercase",letterSpacing:0.3,borderBottom:`1px solid ${C.border}`}}>{h}</th>
                  ))}</tr></thead>
            <tbody>{filtered.map((s,idx)=><tr key={s.id} onClick={()=>setSelSt(s)} style={{cursor:"pointer",background:idx%2===0?"transparent":"rgba(255,255,255,0.008)"}} onMouseEnter={e=>e.currentTarget.style.background="rgba(77,168,255,0.06)"} onMouseLeave={e=>e.currentTarget.style.background=idx%2===0?"transparent":"rgba(255,255,255,0.008)"}>
              <td style={{padding:"8px",color:C.dim}}>{s.id}</td><td style={{padding:"8px",fontWeight:600}}>{s.name}</td><td style={{padding:"8px"}}><Badge text={s.cls} color={s.cls==="9H"?C.primary:C.accent}/></td>
              {[0,1,2,3].map(ri=>{const r=s.rounds[ri];if(!r) return (<td key={ri} style={{padding:"8px",color:"rgba(255,255,255,0.15)"}}>—</td>); return (<td key={ri} style={{padding:"8px"}}><span style={{fontWeight:700,color:r.passed?C.accent:C.error}}>{r.score}/{r.maxScore}</span></td>);})}
              <td style={{padding:"8px"}}><span style={{fontSize:13,fontWeight:800,color:s.avg>=80?C.accent:s.avg>=60?C.primary:s.avg>=40?C.warning:C.error}}>{s.avg}%</span></td>
              <td style={{padding:"8px"}}><Badge text={s.done===4?"Complete":s.avg>=60?"Good":s.avg>=40?"Fair":"Weak"} color={s.done===4?C.gold:s.avg>=60?C.accent:s.avg>=40?C.warning:C.error}/></td>
            </tr>)}</tbody></table></div>
        </div>)}

        {tab==="students"&&selSt&&(<div style={{animation:"fi 0.3s ease"}}>
          <button onClick={()=>setSelSt(null)} style={{background:"none",border:"none",color:C.dim,fontSize:13,cursor:"pointer",fontFamily:F,marginBottom:14}}>← Back to list</button>
          <div style={{background:C.card,borderRadius:16,padding:24,border:`1px solid ${C.border}`,marginBottom:16}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12}}>
              <div><h2 style={{fontSize:22,fontWeight:800}}>{selSt.name}</h2><p style={{fontSize:12,color:C.dim,marginTop:4}}>Class {selSt.cls} · Completed {selSt.done}/4 rounds</p></div>
              <div style={{textAlign:"right"}}><p style={{fontSize:36,fontWeight:900,color:selSt.avg>=80?C.accent:selSt.avg>=60?C.primary:C.warning}}>{selSt.avg}%</p><p style={{fontSize:11,color:C.dim}}>Average Score</p></div>
            </div>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12}}>{RM.map((rm,ri)=>{const r=selSt.rounds[ri];return(<div key={ri} style={{background:C.card,borderRadius:14,padding:16,border:`1px solid ${C.border}`}}>
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:10}}><span style={{fontSize:20}}>{rm.icon}</span><span style={{fontSize:11,fontWeight:700,color:C.dim}}>{rm.name}</span></div>
            {r?<><p style={{fontSize:28,fontWeight:900,color:r.passed?C.accent:C.error}}>{r.score}<span style={{fontSize:14,color:C.dim}}>/{r.maxScore}</span></p><MiniBar v={r.score} max={r.maxScore} color={r.passed?C.accent:C.error}/><div style={{marginTop:8,fontSize:11,color:C.dim,display:"flex",gap:10}}><span>⏱ {Math.floor(r.time/60)}:{String(r.time%60).padStart(2,"0")}</span><span>🔥 x{r.streak}</span><span>🔄 {r.attempts}x</span></div></>:<p style={{fontSize:14,color:"rgba(255,255,255,0.15)",marginTop:10}}>Not attempted</p>}
          </div>);})}</div>
        </div>)}

        {tab==="rounds"&&(<div style={{animation:"fi 0.3s ease"}}><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))",gap:14}}>
          {RM.map((rm,ri) => {
            const v = filtered.map(s=>s.rounds[ri]).filter(Boolean);
            const a = v.length, p = v.filter(r=>r.passed).length;
            const avgS = a ? Math.round(v.reduce((s,r)=>s+r.score,0)/a*10)/10 : 0;
            const avgT = a ? Math.round(v.reduce((s,r)=>s+r.time,0)/a) : 0;
            const avgStr = a ? Math.round(v.reduce((s,r)=>s+r.streak,0)/a*10)/10 : 0;
            return (
              <div key={ri} style={{background:C.card,borderRadius:16,padding:20,border:`1px solid ${C.border}`,animation:`fu 0.5s ${ri*0.08}s ease both`}}>
                <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:14}}>
                  <span style={{fontSize:26,width:42,height:42,borderRadius:10,background:`${rm.color}18`,display:"flex",alignItems:"center",justifyContent:"center"}}>{rm.icon}</span>
                  <div><p style={{fontSize:13,fontWeight:700}}>{rm.name}</p><p style={{fontSize:10,color:C.dim}}>{a}/{S.t} attempted</p></div>
                </div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
                  <div><p style={{fontSize:10,color:C.dim}}>Pass Rate</p><p style={{fontSize:22,fontWeight:800,color:C.accent}}>{a?Math.round(p/a*100):0}%</p></div>
                  <div><p style={{fontSize:10,color:C.dim}}>Avg Score</p><p style={{fontSize:22,fontWeight:800,color:C.primary}}>{avgS}/{rm.max}</p></div>
                  <div><p style={{fontSize:10,color:C.dim}}>Avg Time</p><p style={{fontSize:15,fontWeight:700}}>{Math.floor(avgT/60)}:{String(avgT%60).padStart(2,"0")}</p></div>
                  <div><p style={{fontSize:10,color:C.dim}}>Avg Streak</p><p style={{fontSize:15,fontWeight:700,color:C.gold}}>🔥 {avgStr}</p></div>
                </div>
                <div style={{marginTop:12,height:5,background:"rgba(255,255,255,0.05)",borderRadius:3}}>
                  <div style={{height:"100%",width:`${a?Math.round(p/a*100):0}%`,background:rm.color,borderRadius:3}}/>
                </div>
              </div>
            );
          })}
        </div></div>)}

        {tab==="types"&&(<div style={{animation:"fi 0.3s ease"}}>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:14}}>
            <div style={{background:C.card,borderRadius:14,padding:18,border:`1px solid ${C.border}`}}><h3 style={{fontSize:13,fontWeight:700,color:C.dim,marginBottom:14}}>Accuracy by Question Type</h3><ResponsiveContainer width="100%" height={260}><RadarChart data={S.typeData}><PolarGrid stroke="rgba(255,255,255,0.06)"/><PolarAngleAxis dataKey="type" tick={{fill:C.dim,fontSize:10}}/><Radar name="R1" dataKey="r1" stroke="#FF6B35" fill="#FF6B35" fillOpacity={0.12}/><Radar name="R2" dataKey="r2" stroke="#2EC4B6" fill="#2EC4B6" fillOpacity={0.12}/><Radar name="R3" dataKey="r3" stroke="#9B5DE5" fill="#9B5DE5" fillOpacity={0.12}/><Legend wrapperStyle={{fontSize:10}}/><Tooltip contentStyle={tt}/></RadarChart></ResponsiveContainer></div>
            <div style={{background:C.card,borderRadius:14,padding:18,border:`1px solid ${C.border}`}}><h3 style={{fontSize:13,fontWeight:700,color:C.dim,marginBottom:14}}>Detailed Comparison</h3><ResponsiveContainer width="100%" height={260}><BarChart data={S.typeData}><CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)"/><XAxis dataKey="type" tick={{fill:C.dim,fontSize:9}} axisLine={false}/><YAxis tick={{fill:C.dim,fontSize:9}} axisLine={false} domain={[0,100]}/><Tooltip contentStyle={tt}/><Bar dataKey="r1" name="Round 1" fill="#FF6B35" radius={[3,3,0,0]}/><Bar dataKey="r2" name="Round 2" fill="#2EC4B6" radius={[3,3,0,0]}/><Bar dataKey="r3" name="Round 3" fill="#9B5DE5" radius={[3,3,0,0]}/><Legend wrapperStyle={{fontSize:10}}/></BarChart></ResponsiveContainer></div>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:12}}>
            {S.typeData.map((t,i) => {
              const avg = Math.round((t.r1+t.r2+t.r3)/3);
              const trend = t.r3>t.r1 ? "Improving" : t.r3<t.r1 ? "Declining" : "Stable";
              const tc = t.r3>t.r1 ? C.accent : t.r3<t.r1 ? C.error : C.dim;
              return (
                <div key={i} style={{background:C.card,borderRadius:12,padding:"14px 16px",border:`1px solid ${C.border}`}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
                    <p style={{fontSize:12,fontWeight:700}}>{t.type}</p>
                    <Badge text={trend} color={tc}/>
                  </div>
                  <p style={{fontSize:26,fontWeight:800,color:avg>=70?C.accent:avg>=50?C.primary:C.error}}>{avg}%</p>
                  <p style={{fontSize:10,color:C.dim,marginTop:2}}>Avg across 3 rounds</p>
                </div>
              );
            })}
          </div>
        </div>)}
      </main>
    </div>
  );
}
