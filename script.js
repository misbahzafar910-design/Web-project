const KEY='uniconnect';
let D={
profile:{name:'Misbah Zafar',roll:'FA24B1-CS-044',program:'BS Computer Science',semester:'5',email:'student@example.edu'},
courses:[{code:'CS301',name:'Database Systems',teacher:'Dr. Ahmed',credits:3},{code:'CS302',name:'Operating Systems',teacher:'Ms. Sana',credits:3},{code:'CS303',name:'Web Engineering',teacher:'Mr. Bilal',credits:3},{code:'CS304',name:'Computer Networks',teacher:'Dr. Hina',credits:3},{code:'CS305',name:'Software Engineering',teacher:'Mr. Usman',credits:3},{code:'MT301',name:'Linear Algebra',teacher:'Ms. Ayesha',credits:3}],
attendance:[{course:'Database Systems',attended:22,total:24},{course:'Operating Systems',attended:16,total:24},{course:'Web Engineering',attended:20,total:22},{course:'Computer Networks',attended:19,total:23},{course:'Software Engineering',attended:21,total:22},{course:'Linear Algebra',attended:17,total:24}],
assignments:[{title:'ER diagram',course:'Database Systems',due:'2027-01-05',status:'Pending'},{title:'CPU scheduling report',course:'Operating Systems',due:'2027-01-09',status:'Pending'},{title:'Portfolio page',course:'Web Engineering',due:'2026-12-24',status:'Submitted'},{title:'Subnetting worksheet',course:'Computer Networks',due:'2027-01-07',status:'Pending'},{title:'SRS document',course:'Software Engineering',due:'2027-01-12',status:'Pending'},{title:'Matrices problem set',course:'Linear Algebra',due:'2026-12-22',status:'Submitted'},{title:'SQL queries lab',course:'Database Systems',due:'2026-12-18',status:'Submitted'}],
timetable:[['Monday','09:00','Database Systems','Room 12'],['Tuesday','11:00','Operating Systems','Room 8'],['Wednesday','10:00','Web Engineering','Lab 2'],['Thursday','09:00','Database Systems','Lab 1'],['Monday','11:00','Computer Networks','Room 5'],['Tuesday','09:00','Software Engineering','Room 10'],['Wednesday','12:00','Linear Algebra','Room 3'],['Thursday','11:00','Operating Systems','Lab 3'],['Friday','09:00','Web Engineering','Lab 2'],['Friday','11:00','Computer Networks','Lab 4']],
results:[['Programming Fundamentals','A','4.0'],['Object Oriented Programming','B+','3.3'],['Data Structures','A-','3.7'],['Discrete Mathematics','B','3.0'],['Digital Logic Design','A','4.0'],['Communication Skills','A-','3.7'],['Calculus','B+','3.3']],
notes:['Mid-term schedule has been posted.','ER diagram is due on 5 January.','Library will close early on Friday.','Database Systems quiz is on Monday.','Fee submission deadline is 15 January.','Project proposals for Software Engineering are open.','Sports week registration has started.']
};
try{let s=JSON.parse(localStorage.getItem(KEY+'2'));
if(!s){s=JSON.parse(localStorage.getItem(KEY));if(s&&s.profile)for(const [k,f] of [['courses','name'],['attendance','course'],['assignments','title']])s[k].push(...D[k].filter(n=>!s[k].some(o=>o[f]===n[f])));if(s&&s.profile)s={...D,profile:s.profile,courses:s.courses,attendance:s.attendance,assignments:s.assignments}}
if(s&&s.profile)D=s}catch(e){}
const save=()=>{try{localStorage.setItem(KEY+'2',JSON.stringify(D))}catch(e){}};
const $=id=>document.getElementById(id);
const esc=v=>String(v).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const names=()=>D.courses.map(c=>c.name);
const SCHEMA={
courses:[['code','Code'],['name','Course name'],['teacher','Teacher'],['credits','Credit hours','number']],
attendance:[['course','Course',names],['attended','Classes attended','number'],['total','Total classes','number']],
assignments:[['title','Title'],['course','Course',names],['due','Due date','date'],['status','Status',()=>['Pending','Submitted']]],
profile:[['name','Name'],['roll','Roll number'],['program','Program'],['semester','Semester','number'],['email','Email','email']]
};
const PAGES={home:'Dashboard',profile:'Profile',courses:'Courses',attendance:'Attendance',assignments:'Assignments',timetable:'Timetable',results:'Results',notes:'Notifications'};
let page='home',armed=-1,logged=false,mode=null;
const isNew=()=>mode??!D.pass;
const pct=a=>a.total>0?Math.round(a.attended/a.total*100):0;
const table=(h,rows)=>`<div class="box scroll"><table><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`;
const plain=(h,rows)=>table(h,rows.map(r=>r.map(esc)));
function crud(k){
 if(!D[k].length)return '<div class="box">Nothing here yet. Use the Add button to create your first entry.</div>';
 const f=SCHEMA[k],att=k==='attendance';
 return table([...f.map(x=>x[1]),...(att?['Percentage']:[]),'Actions'],D[k].map((r,i)=>[
  ...f.map(x=>esc(r[x[0]])),
  ...(att?[`<span class="${pct(r)<75?'bad':''}">${pct(r)}%${pct(r)<75?' (short)':''}</span>`]:[]),
  `<button class="btn alt" data-edit="${i}">Edit</button> <button class="btn del" data-del="${i}">${armed===i?'Confirm delete':'Delete'}</button>`]));
}
function render(){
 $('nav').innerHTML='<b>UniConnect</b>'+Object.entries(PAGES).map(([k,v])=>`<button data-go="${k}" ${k===page?'aria-current="page"':''}>${v}</button>`).join('')+'<button data-out="1">Logout</button>';
 $('login').hidden=logged;$('nav').inert=$('main').inert=!logged;
 $('lnl').hidden=!isNew();
 $('lmsg').textContent=isNew()?'Create your account first.':'Sign in to open your student portal.';
 $('lbtn').textContent=isNew()?'Sign up':'Sign in';
 $('lsw').textContent=isNew()?'I already have an account':'Create a new account';
 $('lsw').hidden=!D.pass;
 let h='',btn='';
 const p=D.profile;
 if(page==='home'){
  const a=D.attendance.reduce((s,x)=>({attended:s.attended+ +x.attended,total:s.total+ +x.total}),{attended:0,total:0});
  const due=D.assignments.filter(x=>x.status==='Pending');
  const gpa=(D.results.reduce((s,r)=>s+ +r[2],0)/D.results.length).toFixed(2);
  h='<div class="grid">'+[['courses','Courses',D.courses.length],['attendance','Attendance',pct(a)+'%'],['assignments','Pending work',due.length],['results','Average grade points',gpa]].map(c=>`<button class="box btn alt" data-go="${c[0]}">${c[1]}<strong>${c[2]}</strong></button>`).join('')+'</div>'+
  '<h2>Due next</h2>'+(due.length?plain(['Title','Course','Due'],due.sort((x,y)=>x.due.localeCompare(y.due)).map(x=>[x.title,x.course,x.due])):'<div class="box">No pending assignments.</div>');
 }else if(page==='profile'){
  h=table(['Field','Details'],SCHEMA.profile.map(f=>[f[1],esc(p[f[0]])]));
  btn='<button class="btn" data-edit="0">Edit profile</button>';
 }else if(SCHEMA[page]){h=crud(page);btn='<button class="btn" data-edit="-1">Add new</button>'}
 else if(page==='timetable')h=plain(['Day','Time','Course','Room'],D.timetable);
 else if(page==='results')h=plain(['Course','Grade','Grade points'],D.results);
 else h=D.notes.map(n=>`<div class="box">${esc(n)}</div>`).join('');
 $('main').innerHTML=`<div class="head"><h1>${page==='home'?'Welcome, '+esc(p.name):PAGES[page]}</h1>${btn}</div>${h}`;
}
function edit(i){
 const k=page,old=k==='profile'?D.profile:D[k][i]||{};
 $('form').innerHTML=`<h2>${i<0?'Add':'Edit'} ${PAGES[k].toLowerCase()}</h2>`+SCHEMA[k].map(([n,l,t])=>`<label>${l}${typeof t==='function'?`<select name="${n}" required>${[...new Set([...t(),...(old[n]?[old[n]]:[])])].map(o=>`<option ${o===old[n]?'selected':''}>${esc(o)}</option>`).join('')}</select>`:`<input name="${n}" type="${t||'text'}" ${t==='number'?'min="0"':''} value="${esc(old[n]??'')}" required>`}</label>`).join('')+'<button class="btn">Save</button> <button type="button" class="btn alt" id="cancel">Cancel</button>';
 $('cancel').onclick=()=>$('dlg').close();
 $('form').onsubmit=e=>{
  const v=Object.fromEntries(new FormData(e.target));
  if(k==='attendance'&&+v.attended>+v.total){
   e.preventDefault();const x=e.target.elements.attended;
   x.setCustomValidity('Attended cannot be more than total');x.reportValidity();x.oninput=()=>x.setCustomValidity('');return;
  }
  if(k==='courses'&&old.name&&old.name!==v.name)[...D.attendance,...D.assignments].forEach(r=>{if(r.course===old.name)r.course=v.name});
  if(k==='profile')D.profile=v;else if(i<0)D[k].push(v);else D[k][i]=v;
  save();setTimeout(render);
 };
 $('dlg').showModal();
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const d=b.dataset;
 if(d.sw){mode=!isNew();$('lerr').textContent='';render()}
 else if(d.in){
  const n=$('ln').value.trim(),r=$('lr').value.trim(),w=$('lp').value,err=t=>$('lerr').textContent=t;
  if(isNew()){
   if(!n||!r||w.length<4)return err('Enter your name, roll number and a password of at least 4 characters.');
   D.profile.name=n;D.profile.roll=r;D.pass=w;mode=false;save();$('lp').value='';err('Account created. Now sign in.');render();
  }else if(D.pass&&r.toLowerCase()===D.profile.roll.toLowerCase()&&w===D.pass){logged=true;mode=null;err('');$('lp').value='';render()}
  else err('Wrong roll number or password. Check both and try again.');
 }
 else if(d.out){logged=false;page='home';armed=-1;render()}
 else if(d.go){page=d.go;armed=-1;render()}
 else if(d.edit!==undefined){armed=-1;edit(+d.edit)}
 else if(d.del!==undefined){
  const i=+d.del;
  if(armed===i){D[page].splice(i,1);armed=-1;save()}else armed=i;
  render();
 }
});
$('login').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.tagName==='INPUT')$('lbtn').click()});
render();
