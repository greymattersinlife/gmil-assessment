
const dims=[
['Know yourself','Emotional awareness','Name one feeling and the event that came just before it.',
'I notice a change in my body|I notice a change in my thoughts','I recognise a familiar trigger as it happens|I recognise it when I look back','I find words for a feeling by talking|I find words for it on my own','I notice my mood through my tone|I notice it through what I do'],
['Know yourself','Needs and expectations','Complete “I felt ___ because ___ mattered to me.”',
'I recognise what I want first|I recognise what I want to avoid first','I ask for reassurance in words|I ask for time together','I think about my own needs first|I consider our shared needs first','I name my expectations early|I clarify them as situations arise'],
['Manage emotions','Handling strong feelings','Before replying, pause long enough to choose your next sentence.',
'I steady myself by staying quiet|I steady myself by moving around','I ask for time before replying|I ask to slow the conversation down','I work through frustration privately|I talk it through with someone I trust','I calm down by checking the facts|I calm down by naming my feelings'],
['Manage emotions','Making things right','Identify one action you own and one change you can follow through on.',
'I reconnect through a small gesture|I reopen the conversation directly','I acknowledge the impact first|I ask about their experience first','I offer an apology in writing|I apologise in conversation','I suggest a change for next time|I ask what would help now'],
['Understand the other person','Understanding their feelings','If welcome, check your impression with “Did I understand that correctly?”',
'I pick up changes in their tone|I pick up changes in their usual routine','I ask about their feelings directly|I share what I noticed and wait','I imagine being in their position|I recall what they have told me matters','I listen for the feelings behind their words|I listen for the needs behind their words'],
['Understand the other person','Responding to needs','Ask whether listening, practical help or space would be useful.',
'I offer practical help first|I offer to listen first','I check in soon after a difficult event|I give them time before checking in','I offer a specific way to help|I ask what help they would prefer','I respond to good news by asking for details|I suggest a way to celebrate'],
['Nurture connection','Showing care','Choose one small gesture they have said they enjoy.',
'I express appreciation in words|I show appreciation through actions','I plan time together|I make room for spontaneous moments','I remember dates that matter|I remember small everyday preferences','I send something that reminds me of them|I tell them I was thinking of them'],
['Nurture connection','Honest communication','Describe one event without guessing motives. Name its impact on you.',
'I raise one concern at a time|I describe the larger pattern','I share my view first|I invite their view first','I prepare for sensitive topics in writing|I work out my words as we speak','I check understanding by summarising|I check understanding by asking a question'],
['Grow together','Boundaries and individuality','Identify one limit you need and one limit the other person has expressed.',
'I state my limit briefly|I explain why the limit matters','I plan time alone in advance|I ask for space when I need it','I check before offering advice|I wait for them to ask for advice','I protect our privacy by agreeing what to share|I ask permission each time'],
['Grow together','Investing in the relationship','Set aside ten minutes this week for a shared interest, if welcome.',
'I maintain a familiar ritual|I introduce something new','I plan around important milestones|I focus on everyday contact','I revisit our plans at regular intervals|I revisit plans when circumstances change','I support their growth by encouraging them|I help them make time for their goals']
]
const health=[
['Emotional safety','I could disagree without fearing how the other person would react.','I could say no without being pressured.','I felt safe sharing vulnerable feelings.','My privacy was respected.'],
['Connection and belonging','I felt understood when I talked about something important.','I enjoyed ordinary moments with this person.','I felt included in their life.','I felt cared for when I was having a hard time.'],
['Reciprocity and respect','We both had a say in decisions affecting us.','The effort we each made felt fair to me.','We followed through on commitments to each other.','After tension, we both made an effort to reconnect.'],
['Growth and fulfilment','I had room to pursue my own interests.','We adapted our expectations when things changed.','We could talk about what we wanted for the future.','I felt fulfilled by our relationship.']]
const care=[
['Words of affirmation','A heartfelt “Thank you for listening” or a message saying “I believe in you.”','How important are words of appreciation or encouragement to me?','How often did they thank me or offer words of encouragement?','How often did I thank them or offer words of encouragement?'],
['Quality time','A walk together or a phone call where both people give each other their full attention.','How important is uninterrupted time together to me?','How often did they give me their full attention while we spent time together?','How often did I give them my full attention while we spent time together?'],
['Acts of service','Running an errand or taking care of a task to make a busy day easier.','How important is practical help with everyday tasks to me?','How often did they help me with a task?','How often did I help them with a task?'],
['Thoughtful gifts','A favourite snack, a handmade card or a small keepsake chosen with care.','How important is receiving a thoughtful gift to me?','How often did they give me a thoughtful gift?','How often did I give them a thoughtful gift?'],
['Welcome physical touch','A hug or a hand held for comfort, only when both people freely welcome the contact.','How important to me is physical affection that we both welcome?','How often did they initiate physical affection that we both welcomed?','How often did I initiate physical affection that we both welcomed?'],
['Emotional presence','Listening to someone share a difficult experience without rushing to offer advice.','How important is feeling heard when I share my emotions?','How often did they listen to my feelings without rushing to give advice?','How often did I listen to their feelings without rushing to give advice?'],
['Freedom and growth','Supporting a personal choice, such as taking a class or making time for an independent interest.','How important is having their support for my choices and interests?','How often did they support my choices and interests?','How often did I support their choices and interests?']
]
const fields=[['Name or nickname (optional)'],['Age in years'],['Gender','Woman','Man','Non-binary','Another identity','Prefer not to say'],['Relationship type','Spouse','Partner','Dating','Friend','Parent','Adult child','Sibling','Other family member','Other close adult'],['Relationship duration','Under 4 weeks','4 weeks to under 3 months','3–5 months','6–11 months','1–2 years','3–5 years','6–10 years','Over 10 years'],['Living arrangement','Together','Separately nearby','Long distance','Varies','Prefer not to say'],['Current phase','Getting closer','Steady','In transition','Experiencing strain','Rebuilding','Unsure'],['What brings you here?','Understand myself','Deepen connection','Understand tension','Consider boundaries','Explore change','Just curious']]
const freq=['Never','Rarely','Sometimes','Often','Almost always','Skip / N/A'],scale=['Much more A','More A','Both equally','More B','Much more B','Skip / N/A'],importance=['Very low','Low','Moderate','High','Very high','Skip / N/A'],refs=['When did you feel most like yourself with them?','Which emotion do you find hardest to express?','Looking back, what did you do that helped the relationship grow?','What would you like to receive more of?','What small change will you try this week?']
const pages=[...dims.flatMap((d,i)=>d.slice(3).map((q,j)=>[d[0],d[1],q,scale,i,j])),...health.map(h=>['Relationship experience',h[0],h.slice(1),freq]),...care.map(c=>['Ways of caring',...c.slice(0,2),importance])]
let data={},pos=0,edit=false,coach=false
const e=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
function show(html){app.innerHTML=html;app.focus({preventScroll:true});app.style.outline='none';scrollTo(0,0)}
function clearAll(){sentId=pendingId=null;data={};edit=coach=false;pos=0;show('<section><h2>Session cleared</h2><p>Any files you printed or saved remain on your device.</p><button onclick="home()">Start again</button></section>')}
function home(){show(`<article><div><small>Personal relationship assessment</small><h1>RELATE<br><em>Profile</em></h1><h3>How do I show up in this relationship?</h3><p>Explore how you handle emotions, what you experience together and the ways you give and receive care.</p><p class=note>One close adult relationship · 20–30 minutes</p><button class=go onclick="profile()">Begin assessment &nbsp; →</button> <button onclick="sample()">Sample report</button></div>
<svg viewBox="0 0 430 440" aria-hidden="true"><defs><linearGradient id="sea" x2="1" y2="1"><stop stop-color="#74aaa0"/><stop offset="1" stop-color="#125958"/></linearGradient><linearGradient id="sun" x2="1" y2="1"><stop stop-color="#efac7b"/><stop offset="1" stop-color="#b85946"/></linearGradient></defs><circle cx="210" cy="215" r="198" fill="#f9e9d4"/><circle cx="216" cy="96" r="52" fill="#f5bc5d"/><path fill="url(#sea)" d="M33 310Q93 251 82 177C62 43 184 44 184 145L211 190L189 197Q191 244 156 228Q136 288 250 310L214 411Q93 409 33 310"/><path fill="url(#sun)" d="M389 308Q342 257 355 176C369 49 252 60 250 146L226 186L246 196Q245 244 279 229Q297 290 171 313L214 411Q335 410 389 308"/>${Array.from({length:10},(_,i)=>'<path d="M15 '+(278+i*9)+' Q128 '+(407+i*7)+' 218 '+(322+i*8)+' T420 '+(295+i*8)+'" fill="none" stroke="#fff7e9" stroke-width="2"/>').join('')}<path d="M145 150q12 10 26 0M262 150q12 10 26 0" stroke="#fff" stroke-width="3" fill="none"/></svg></article><aside><b>Your privacy</b> · Answers stay in your browser unless you choose to share a report with Dr. Archana Gupta at the end. Refreshing clears your local answers. Use a private device. This is a coaching reflection for adults, not a clinical diagnosis.</aside>`)}
const brand='<div class=brand><img src=\"'+document.querySelector('header img').src+'\" alt="">GreyMattersInLife</div>'
function profile(){show(`<section><small>Before you begin</small><h2>Choose one relationship</h2><p>Think of another adult. Each section tells you how far back to think. For a newer relationship, use only the time since the relationship began. Please leave out their name.</p><form autocomplete=off onsubmit="event.preventDefault();edit?review():safety()"><div class=grid>${fields.map(([f,...o],i)=>`<label>${f}${i<2?`<input ${i?'type=number min=18 max=120 required':'maxlength=45'} value="${e(data['f'+i])}" oninput="data.f${i}=this.value">`:`<select required onchange="data.f${i}=this.value"><option value="">Choose…</option>${o.map(x=>'<option '+(data['f'+i]==x?'selected':'')+'>'+x+'</option>').join('')}</select>`}</label>`).join('')}</div><p class=note>These details give context and never change your scores. Your age and gender stay out of printed reports.</p><nav><button type=button onclick="edit?review():home()">Back</button><button class=go>${edit?'Save & review':'Continue →'}</button></nav></form></section>`)}
function safety(){show(`<section><small>Private check · unscored</small><h2>Is it safe to reflect here?</h2><p>Do you fear this person’s reaction when you disagree? Have they threatened, hurt, monitored or pressured you? Could someone checking this device put you at risk?</p><aside>If any answer is yes or uncertain, you can stop here. You are never responsible for another person’s harmful behaviour. Consider private support from a trusted person or specialist service using a safer device. If in immediate danger, contact local emergency services if safe.</aside><p>No answers to this check are recorded. Clearing the page does not erase browsing history.</p><nav><button onclick="clearAll()">Exit</button><button class=go onclick="contextPage()">I choose to continue</button></nav></section>`)}
function choices(k,label,opts){return `<fieldset><legend>${label}</legend><div class=opt>${opts.map((v,i)=>`<label><input type=radio required name="${k}" ${data[k]===i?'checked':''} onchange="data['${k}']=${i}">${v}</label>`).join('')}</div></fieldset>`}
const trends=['Significantly better','Somewhat better','Largely unchanged','Somewhat more challenging','Significantly more challenging','Too early to assess','Prefer not to say']
const factors=['Professional or financial pressures','Health-related challenges','Family responsibilities','Physical distance','Major life transitions','Unresolved disagreements','Other circumstances','None of the above','Prefer not to say']
const ageBand=()=>fields[4].indexOf(data.f4)
const period=n=>ageBand()<(n<40?4:n<44?2:3)?'Since the relationship began':n<40?'Past six months':n<44?'Past four weeks':'Past three months'
const careLabels=i=>care[i-44].slice(2).map((x,j)=>'<span class="when">'+(j?period(i):'In general · no time limit')+'</span>'+x)
function markFactor(box){
 const boxes=[...box.form.querySelectorAll('[name=factor]')]
 if(box.checked)for(const b of boxes)if(b!==box && (+box.value>=7||+b.value>=7))b.checked=false
 data.factors=boxes.filter(b=>b.checked).map(b=>+b.value)
}
function trendIndex(){return ageBand()<4?5:data.trend}
function contextPage(){
 const newer=ageBand()<4
 show(`<section class=context><small>Relationship context · unscored</small><h2>What’s changed?</h2><p>Both answers appear in your report and in any copy you choose to share with your assessor. You may leave either blank.</p>
 <form onsubmit="event.preventDefault();edit?review():go(0)">
 <fieldset><legend>Compared with six months ago, how would you describe your relationship today?</legend>
 ${newer?'<aside><b>Too early to assess</b> · Your relationship began less than six months ago.</aside>':'<div class=grid>'+trends.map((x,i)=>`<label><input type=radio name=trend value="${i}" ${data.trend===i?'checked':''} onchange="data.trend=${i}">${x}</label>`).join('')+'</div>'}</fieldset>
 <fieldset><legend>Which recent circumstances may have influenced your relationship?</legend><p class=note>Select all that apply.</p><div class=grid>${factors.map((x,i)=>`<label><input type=checkbox name=factor value="${i}" ${data.factors?.includes(i)?'checked':''} onchange="markFactor(this)">${x}</label>`).join('')}</div></fieldset>
 <nav><button type=button onclick="edit?review():profile()">Back</button><button class=go>${edit?'Return to review':'Continue →'}</button></nav></form></section>`)
}
function contextSummary(){return `<aside><small>Relationship context · unscored</small><p><b>Compared with six months ago</b><br>${trends[trendIndex()]||'Skipped'}</p><b>Recent circumstances</b><br>${data.factors?.map(i=>factors[i]).join(' · ')||'Skipped'}</aside>`}

function go(n){pos=n;if(n===51)return reflect();let [area,title,q,opts]=pages[n];show(`<section><div class=row><small>${area}</small><span>${n<40?'Pair '+(n+1)+' / 40':n<44?'Set '+(n-39)+' / 4':'Care '+(n-43)+' / 7'}</span></div><progress value="${n+1}" max=52></progress><h2>${title}</h2><form onsubmit="event.preventDefault();edit?review():go(pos+1)">${n<40?`<p><span class="when">${period(n)}</span>Which response was more typical of you with the other person?</p><div class=grid>${q.split('|').map((x,i)=>'<div class=pair><small>'+('AB'[i])+'</small><p>'+x+'.</p></div>').join('')}</div>${choices('p'+n,'My usual response',opts)}<p class=note>Both choices can be useful. Choose what you actually did. Skip if neither fits.</p>`:n<44?`<p><span class=when>${period(n)}</span>How often was each statement true for you?</p>`+q.map((x,j)=>choices('h'+n+j,x,freq)).join(''):`<aside class="example"><small>For example</small><strong>${q}</strong></aside><div class="period"><b>Rate what matters to you in general. For giving and receiving, use the period shown below.</b> Choose “Skip / N/A” for any question that doesn’t apply.</div>`+careLabels(n).map((x,j)=>choices('c'+n+j,x,j?freq:importance)).join('')}<nav><button type=button onclick="edit?review():pos?go(pos-1):contextPage()">Back</button><button class=go>${edit?'Return to review':'Next →'}</button></nav></form></section>`)}
function reflect(){show('<section><small>Optional · private notes</small><h2>Pause and reflect</h2><p>Think about your whole relationship, from the beginning to today. These notes appear only in your personal report. Avoid identifying details.</p>'+refs.map((x,i)=>`<label>${x}<textarea maxlength=300 oninput="data.r${i}=this.value">${e(data['r'+i])}</textarea></label>`).join('')+'<nav><button onclick="go(50)">Back</button><button class=go onclick="review()">Review answers →</button></nav></section>')}
function answer(i){let [a,b,q]=pages[i];return i<40?q.split('|').join(' / ')+' — <b>'+scale[data['p'+i]]+'</b>':(i<44?q:careLabels(i)).map((x,j)=>x+' <b>'+(i>=44&&!j?importance:freq)[data[(i<44?'h':'c')+i+j]]+'</b>').join('<br>')}
function review(){edit=true;show('<section><small>Review before finishing</small><h2>Does this feel accurate?</h2>'+contextSummary()+'<button onclick="contextPage()">Edit context</button> <button onclick="profile()">Edit details</button> <button onclick="reflect()">Edit notes</button>'+pages.map((p,i)=>`<details><summary>${i+1}. ${p[1]} · ${i<40?scale[data['p'+i]]:'View responses'}</summary>${i<44?'<span class=when>'+period(i)+'</span>':''}${answer(i)}<br><button onclick="go(${i})">Edit answer</button></details>`).join('')+'<nav><button onclick="reflect()">Back</button><button class=go onclick="report(false)">Create my report →</button></nav></section>')}
function sample(){data={demo:true,trend:3,factors:[0,3],f0:'Sam',f3:'Friend',f4:'3–5 years',f6:'In transition',f7:'Understand myself'};for(let i=0;i<40;i++)data['p'+i]=(i*3+1)%5;for(let i=40;i<44;i++)[3,4,2,3,3,1,2,3,2,2,3,3,4,3,4,3].slice(4*(i-40),4*(i-39)).forEach((v,j)=>data['h'+i+j]=v);for(let i=44;i<51;i++)[4,1,3,4,2,2,2,4,3,1,1,1,5,5,5,4,3,4,3,4,2].slice((i-44)*3,(i-43)*3).forEach((v,j)=>data['c'+i+j]=v);report(false)}
function report(mode){
coach=mode
let scores=health.map((h,i)=>{let vals=h.slice(1).map((_,j)=>data['h'+(40+i)+j]).filter(v=>v<5);return vals.length>=3?vals.reduce((a,b)=>a+b)*25/vals.length:null})
let index=scores.includes(null)?'—':Math.round(scores.reduce((a,b)=>a+b)/4)
let caution=health[0].slice(1).some((_,j)=>data['h40'+j]<=2)
let sheet=(title,body)=>`<section class=sheet>${brand}<small>${data.demo?'Fictional sample · ':''}RELATE / ${mode?'Assessor':'Personal'} report</small><h2>${title}</h2>${body}</section>`
let prompt=['When do you feel free to say no? What makes that possible?','Recall the last time you felt truly heard. What was different?','What feels fair to you given each person’s current capacity?','Which part of your life would you like more space for?']
let low=scores.map((s,i)=>s===null?101:s),min=Math.min(...low)
let out=sheet('My relationship experience',`<p>${[data.f0,data.f3,data.f4,data.f6,data.f7].filter(Boolean).map(e).join(' · ')}</p>${caution?'<aside><b>Put safety first.</b> Some answers suggest safety or boundaries may need attention. Seek private support if needed. Avoid joint exercises or sharing if there is risk. No score can establish safety.</aside>':''}<span class=big>${index} / 100</span><p>${period(40)} · Experience index · one person’s perspective. Higher scores mean more frequent positive experiences. This cannot establish compatibility or assign responsibility.</p>${health.map(([h],i)=>`<div class=line><div class=row><b>${h}</b>${scores[i]===null?'Insufficient responses':Math.round(scores[i])+' / 100'}</div>${scores[i]===null?'':'<progress max=100 value="'+scores[i]+'"></progress>'}</div>`).join('')}<p class=note>Never = 0, rarely = 25, sometimes = 50, often = 75, almost always = 100. Each area needs three of four ratings. The index averages all four unrounded area scores. Skips are excluded. No population norms or clinical thresholds apply.</p><aside>${min===101?'Which moment would you like to understand better?':prompt[low.indexOf(min)]}</aside>`)
out+=sheet('My relationship in context',contextSummary()+`<h3>How to read the timeframes</h3>
<div class=line><b>My usual responses</b> · ${period(0)}<br>Which habits do I recognise across different situations?</div>
<div class=line><b>My relationship experience</b> · ${period(40)}<br>Only the ratings in this section contribute to the experience index.</div>
<div class=line><b>Ways of caring</b> · ${period(44)} for care given and received. Importance reflects general preferences, without a time limit.</div>
<div class=line><b>Reflection</b> · The whole relationship, from the beginning to today.</div>
<h3>${mode?'For the coaching conversation':'Something to consider'}</h3>
<p>${mode?'Ask for one recent example and one from an earlier period. What stayed the same? What changed? Explore possible influences without assuming a cause.':'Think of a recent interaction and an earlier one. What felt familiar? What changed as circumstances changed?'}</p>`)
for(let k=0;k<10;k+=5)out+=sheet(k?'How I relate to them':'How I respond', '<span class=when>'+period(0)+'</span><p>Each example highlights a preference you selected most clearly in that area. Neither side earns points.</p>'+dims.slice(k,k+5).map((d,t)=>{
let i=k+t,choices=d.slice(3).map((s,j)=>[s.split('|'),data['p'+(4*i+j)]]).filter(x=>x[1]<5).sort((a,b)=>Math.abs(b[1]-2)-Math.abs(a[1]-2)),v=choices[0]
return `<div class=line><b>${d[1]}</b><br>${!v?'No examples rated':v[1]===2?'Both approaches felt equally typical in the pairs you answered':v[0][+(v[1]>2)]}.<br><em>${mode?'Explore':'Try'}</em> · ${d[2]}</div>`}).join(''))
let gaps=[]
out+=sheet('How care travels between us',`<p><span class=when>Received and offered · ${period(44)}</span>Importance reflects general preferences. The first five forms draw on Gary Chapman’s five love languages. Emotional presence and freedom are additional GMIL prompts. Each can matter in different ways.</p><table><tr><th>Form of care</th><th>Value</th><th>Received</th><th>Offered</th></tr>${care.map((x,i)=>{let vs=[0,1,2].map(j=>data['c'+(44+i)+j]),name=x[0];if(vs[0]>=3&&vs[0]<5&&vs[1]<2)gaps.push(name);return '<tr><td>'+name+'</td>'+vs.map(v=>'<td>'+(v===5?'—':v+1)+'</td>').join('')+'</tr>'}).join('')}</table><p class=note>Value runs from 1 (very low) to 5 (very high). Received and offered run from 1 (never) to 5 (almost always). A dash means skipped. Giving something often does not tell us how the other person experiences it.</p><aside>${gaps.length?'Important to you and seldom received — '+gaps.join(', ')+'. What would enough look like in a real moment?':'Which gesture felt especially meaningful recently? What made it land well?'}</aside><h3>My next seven days</h3><p>${caution?'Keep this private. Consider what support would help you feel safer.':'Choose one practice from your profile. Decide when you will try it and what you will look for. In a week, note what you felt, what you did and what changed.'}</p>`)
if(!mode&&refs.some((_,i)=>data['r'+i]))out+=sheet('My notes','<span class=when>Across the whole relationship</span>'+refs.map((x,i)=>data['r'+i]?'<div class=line><b>'+x+'</b><br>'+e(data['r'+i])+'</div>':'').join(''))
if(mode){out+=sheet('Coaching conversation','<p>Ask permission to explore one moment. Check privately for safety before discussing communication. Where coercion or fear is present, prioritise individual specialist support. Never coach someone to take responsibility for another’s harm.</p><h3>Know</h3><p>What happened? What did you feel, and what did you assume they meant?</p><h3>Flow</h3><p>How did you respond? What was within your control? Where might another response have helped?</p><h3>Glow</h3><p>What small action feels safe and worthwhile? How will you notice its effect?</p><aside>Read each preference in context. Ask for a counterexample. A low experience score alongside frequent care may reflect unmet needs, stress or unequal effort. Check the interpretation with the participant.</aside>')
for(let i=0;i<40;i+=10)out+=sheet(period(0)+' · Preference details · '+(i+1)+'–'+(i+10),pages.slice(i,i+10).map((p,j)=>'<div class=line>'+(i+j+1)+'. '+answer(i+j)+'</div>').join(''))
out+=sheet(period(40)+' · Experience details',health.map((h,i)=>'<h3>'+h[0]+'</h3>'+answer(40+i)).join(''))}
let controls=admin?'<nav class=hide><button onclick="dashboard(offset)">All reports</button><button class=go onclick="print()">Print / Save PDF</button></nav>':`<nav class=hide><button onclick="${data.demo?'data={};home()':sentId?'clearAll()':'review()'}">${data.demo?'Close sample':sentId?'Clear & exit':'Review answers'}</button><button class=go onclick="print()">Print / Save PDF</button></nav><p class="hide note">Printed copies may contain sensitive details.</p>`
show(controls+(!admin&&!data.demo?sharePanel():'')+out+controls)}
const admin=document.documentElement.dataset.view==='admin'
const endpoint='https://rvgvlrlhfkgydajxcptw.supabase.co/functions/v1/', apiKey='sb_publishable_tmhQ2cwIa7vNUN5wzftpIw_cMY-OdDr'
let authToken=''
async function lead(body){
 const res=await fetch(endpoint+'lead-v11-admin-api',{method:'POST',headers:{apikey:apiKey,'Content-Type':'application/json',...(authToken?{Authorization:'Bearer '+authToken}:{})},body:JSON.stringify(body)})
 if(!res.ok)throw Error()
 return res.json()
}
async function request(path,opts={}){
 return fetch(endpoint+'relate-v12'+path,{...opts,headers:{...opts.headers,apikey:apiKey,...(authToken?{Authorization:'Bearer '+authToken}:{})}})
}
function login(msg=''){
 data={};authToken=''
 show('<section><small>GreyMattersInLife · Restricted access</small><h2>RELATE assessor sign-in</h2><p>Use your GMIL LEAD administrator email and password. Access is limited to the authorised GMIL owner.</p><form onsubmit="event.preventDefault();authenticate(this)"><label>Email<input name="email" type="email" autocomplete="username" required></label><label>Password<input name="password" type="password" autocomplete="current-password" required></label><button class=go>Sign in</button><p role=status>'+msg+'</p></form></section>')
}
async function authenticate(form){
 form.querySelector('button').disabled=true
 try{let result=await lead({action:'login',email:form.elements.email.value.trim(),password:form.elements.password.value})
 if(!result.token||result.role!=='admin')throw Error()
 authToken=result.token;await dashboard()
 }catch{login('Unable to sign in. Check your GMIL credentials and connection.')}
}
async function logout(){const pending=lead({action:'logout'});login('Signed out.');try{await pending}catch{}}

let pendingId, sentId, offset=0
function sharePanel(){
 if(sentId)return '<aside class=hide role=status>Shared with Dr. Archana Gupta · Reference <b>'+sentId.slice(0,8).toUpperCase()+'</b>. Clearing the page does not remove the shared copy. Contact the assessor to request deletion.</aside>'
 return `<aside class=hide><small>Optional · private by default</small><h3>Share with Dr. Archana Gupta?</h3>
 <p>Sharing stores a copy in Supabase for your GMIL assessor until deleted. The copy includes your name or nickname (if entered), relationship details, context, individual ratings and results. Your age, gender, private safety check and reflection notes stay out of the copy.</p>
 <p>You can keep your report private. Only share if safe. To request removal later, give your reference to the assessor.</p>
 <label style="display:flex;align-items:flex-start;gap:10px"><input style="width:20px;flex:none;height:20px;margin-top:4px" type=checkbox onchange="document.getElementById('send').disabled=!this.checked">I consent to storing and sharing my responses with Dr. Archana Gupta for coaching.</label>
 <button style="margin-top:16px" class=go id=send disabled onclick="submitCopy(this)">Share with assessor</button><div id=receipt role=status></div></aside>`
}
async function submitCopy(button){
 if(button.disabled||sentId||admin||data.demo)return
 button.disabled=true
 let box=button.closest('aside'),receipt=document.getElementById('receipt')
 box.querySelector('input').disabled=true
 receipt.textContent='Sending…'
 pendingId??=crypto.randomUUID()
 let answers={f0:data.f0||'',factors:data.factors||[],trend:trendIndex()}
 for(let k of Object.keys(data))if(/^(f[3-7]|[phc][0-9]+)$/.test(k))answers[k]=data[k]
 const token=pendingId
 try{
  const res=await request('/submit',{method:'POST',headers:{'Content-Type':'application/json','X-Relate':'1'},body:JSON.stringify({id:token,consent:true,answers})})
  if(!res.ok||!(await res.json()).saved)throw Error()
  if(token===pendingId){sentId=token;box.outerHTML=sharePanel()}
 }catch{
  receipt.textContent='Sharing could not be confirmed. Please check your connection and try again.'
  button.disabled=false;box.querySelector('input').disabled=false
 }
}
async function dashboard(start=0){
 offset=Math.max(0,start);data={}
 show('<section>Loading submitted reports…</section>')
 try{
  let res=await request('/records?offset='+offset)
  if(res.status===403)return login("Access denied or session expired. Use the authorised GMIL account.")
  if(!res.ok)throw Error()
  let rows=await res.json()
  show(`<section><small>Private · GreyMattersInLife</small><h2>RELATE assessor dashboard</h2><p>Only assessments deliberately shared with you appear here. Keep downloaded reports confidential.</p>
  <nav><button onclick="dashboard()">Refresh</button><button onclick="logout()">Sign out</button></nav>
  ${rows.length?rows.slice(0,50).map(r=>`<div class="line row"><div><b>${e(r.name||'Unnamed participant')}</b><br><span class=note>${new Date(r.created).toLocaleString('en-IN')} · ${r.id.slice(0,8).toUpperCase()}</span></div><div><button class=go onclick="openRecord('${r.id}')">Open report</button> <button onclick="removeRecord('${r.id}')">Delete</button></div></div>`).join(''):'<aside>No shared reports here yet.</aside>'}
  <nav>${offset?'<button onclick="dashboard(offset-50)">Newer</button>':''}${rows.length>50?'<button onclick="dashboard(offset+50)">Older</button>':''}</nav></section>`)
 }catch{show('<section>Unable to load reports. <a href="./">Check sign-in and retry</a></section>')}
}
async function openRecord(id){
 try{let res=await request('/records/'+id);if(!res.ok)throw Error();data=await res.json();report(true)}
 catch{alert('Report unavailable. Refresh the dashboard or sign in again.')}
}
async function removeRecord(id){
 if(!confirm('Permanently delete shared assessment '+id.slice(0,8).toUpperCase()+'?'))return
 try{let res=await request('/records/'+id,{method:'DELETE',headers:{'X-Relate':'1'}});if(!res.ok)throw Error();dashboard(offset)}
 catch{alert('Deletion could not be confirmed. Refresh the dashboard.')}
}
if(admin){
 document.querySelector('header button').outerHTML='<a href="../">Participant page</a>'
 login()
}else home()

