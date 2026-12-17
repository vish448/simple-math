const $=id=>document.getElementById(id)
document.querySelectorAll('[data-i]').forEach(e=>e.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="'+e.dataset.i+'"/></svg>'))
let min=10,items=[],answers=false,sub,b,days=[1,2,3,4,5],timer
function tell(s){$('msg').textContent=s;clearTimeout(timer);timer=setTimeout(()=>$('msg').textContent='',3500)}
let wordMode=false, stories=[]
const scenes=[
 ['I have # marbles.', 'My sister gives me # more.', 'I give my brother #.', 'How many marbles do I have now?'],
 ['There are # ducks on a pond.', '# more ducks land.', '# ducks fly away.', 'How many ducks are on the pond now?'],
 ['Maya has # stickers.', 'She wins # more.', 'She uses # on a card.', 'How many stickers does Maya have left?'],
 ['A bus has # riders.', '# riders get on.', '# riders get off.', 'How many riders are on the bus now?'],
 ['Ben has # apples.', 'He picks # more.', 'He sells #.', 'How many apples does Ben have now?'],
 ['A shelf holds # books.', 'We add # books.', 'We take # books off.', 'How many books are on the shelf now?'],
 ['Zoe has # beads.', 'She finds # more.', 'She uses # for a ring.', 'How many beads does Zoe have left?'],
 ['A shop has # cakes.', 'The baker makes # more.', 'The shop sells #.', 'How many cakes are in the shop now?'],
 ['A box holds # crayons.', 'Leo adds # crayons.', 'Leo takes out # crayons.', 'How many crayons are in the box now?'],
 ['Sam has # coins.', 'He earns # more.', 'He spends #.', 'How many coins does Sam have now?'],
 ['There are # kids at a park.', '# more kids arrive.', '# kids go home.', 'How many kids are at the park now?'],
 ['A jar holds # shells.', 'I put in # more.', 'I take out # shells.', 'How many shells are in the jar now?'],
 ['We have # balloons.', 'We blow up # more.', '# balloons pop.', 'How many balloons do we have now?'],
 ['A team has # points.', 'It earns # more.', 'It loses # points.', 'How many points does the team have now?']
]
function shuffle(list){
 for(let i=list.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[list[i],list[j]]=[list[j],list[i]]
 }
 return list
}
function makeStories(){
 const level=$('level').selectedIndex
 const rand=(lo,hi)=>lo+Math.floor(Math.random()*(hi-lo+1))
 const signs=shuffle([1,-1,1,-1,1,-1,1,-1,1,-1])
 const used=new Set()
 stories=shuffle([...scenes]).slice(0,10).map(([start,plus,minus,end],i)=>{
  const sign=signs[i]
  let a,d,e,mid,result,expression
  do {
   a=level?rand(21,85):rand(3,15)
   d=level?rand(10,59):rand(2,9)
   e=level===2?rand(3,39):0
   mid=a+sign*d
   result=mid-sign*e
   expression=a+(sign>0?' + ':' - ')+d+(e?(sign>0?' - ':' + ')+e:'')
  }while(mid<1||mid>(level?100:20)||result<1||result>100||d===e||used.has(expression))
  used.add(expression)
  const actions=sign>0?[plus,minus]:[minus,plus]
  const question=[start.replace('#',a),actions[0].replace('#',d),e?actions[1].replace('#',e):'',end].filter(Boolean).join(' ')
  return {question,solution:expression+' = '+result}
 })
 answers=false
 render()
}
function showStories(){
 $('title').textContent=answers?'Word problem answers':'Word problems'
 $('grid').innerHTML=stories.map(({question,solution},i)=>
  '<div class="story"><strong>'+(i+1)+'.</strong><div>'+question+'<div class="space">'+(answers?solution:'')+'</div></div></div>').join('')
}
function switchMode(words){
 artMode(false)
 wordMode=words
 answers=false
 $('numbers').hidden=words
 $('reading').hidden=!words
 $('schedule').hidden=words
 $('arithmetic').setAttribute('aria-pressed',!words)
 $('words').setAttribute('aria-pressed',words)
 $('grid').classList.toggle('stories',words)
 if(words&&!stories.length)makeStories()
 else render()
}
function storyPDF(){
 const label=$('level').value
 let content='BT /H 21 Tf 40 789 Td ('+$('title').textContent+' - '+label+') Tj ET BT /C 12 Tf 40 756 Td (Name) Tj 325 0 Td (Date) Tj ET 80 754 m 315 754 l 405 754 m 550 754 l S\n'
 stories.forEach(({question,solution},i)=>{
  const y=717-i*68
  let lines=['']
  for(const word of question.split(' ')){
   if(lines.at(-1).length+word.length+1>76)lines.push('')
   lines[lines.length-1]+=(lines.at(-1)?' ':'')+word
  }
  content+='BT /H 13 Tf 39 '+y+' Td ('+(i+1)+'.) Tj ET\n'
  lines.forEach((line,j)=>content+='BT /C 13 Tf 65 '+(y-j*16)+' Td ('+line+') Tj ET\n')
  content+=answers?'0.71 0.1 0.36 rg BT /H 13 Tf 65 '+(y-39)+' Td ('+solution+') Tj ET 0 g\n':'65 '+(y-43)+' m 320 '+(y-43)+' l S\n'
 })
 return content
}

function generate(){
 sub=25-$('add').value/4;b=Math.round(sub*$('borrow').value/100)
 $('ap').value=$('add').value+'%';$('bp').value=sub?$('borrow').value+'%':'—'
 $('ac').textContent=25-sub+' additions';$('sc').textContent=sub+' subtractions';$('bc').textContent=b+' of '+sub+' subtractions require borrowing';$('borrow').disabled=!sub
 $('two').classList.toggle('on',min===10);$('three').classList.toggle('on',min===100)
 items=[];let seen=new Set(),rand=()=>min+Math.floor(Math.random()*9*min)
 while(items.length<25){
 let x=rand(),y=rand(),n=items.length,s=n<sub
 if(s?(x<=y||((x%10<y%10||x%100<y%100)!==(n<b))):x+y>min*10)continue
 let k=s?x+'-'+y:Math.min(x,y)+'+'+Math.max(x,y)
 if(seen.has(k))continue
 seen.add(k);items.push([x,(s?'-':'+')+y,s?x-y:x+y])
 }
 for(let i=24;i;i--){let j=Math.floor(Math.random()*(i+1));[items[i],items[j]]=[items[j],items[i]]}
 answers=false;render()
}
function render(){
 $('key').lastChild.textContent=answers?'Hide answers':'Answer key'
 if(wordMode)return showStories()
 $('title').textContent=answers?'Answer key':sub===0?'Addition':sub===25?'Subtraction':'Add and subtract'
 $('grid').innerHTML=items.map(([x,y,z])=>'<div class=sum>'+x+'<br>'+y+(answers?'<span>'+z+'</span>':'')+'</div>').join('')
}
$('two').onclick=()=>{min=10;generate()};$('three').onclick=()=>{min=100;generate()}
$('add').oninput=$('borrow').oninput=generate
$('gen').onclick=()=>{wordMode?makeStories():generate();tell((wordMode?10:25)+' new questions ready')}
$('key').onclick=()=>{answers=!answers;render()}
$('printBtn').onclick=()=>window.print()
function pdf(){
 if(tracing)return tracingPDF()
 if(colouring)return colouringPDF()
 let p=wordMode?storyPDF():'BT /H 25 Tf 40 777 Td ('+$('title').textContent+') Tj ET BT /H 12 Tf 40 742 Td (Name) Tj 320 0 Td (Date) Tj ET 80 740 m 315 740 l 395 740 m 550 740 l S 1.3 w\n'
 if(!wordMode)items.forEach(([a,d,z],i)=>{
 let x=113+106*(i%5),y=673-135*Math.floor(i/5)
 function line(v,h){p+='BT /C 27 Tf '+(x-16.2*String(v).length)+' '+h+' Td ('+v+') Tj ET\n'}
 line(a,y);line(d,y-29);p+=(x-69)+' '+(y-37)+' m '+(x+3)+' '+(y-37)+' l S\n'
 if(answers){p+='0.71 0.10 0.36 rg ';line(z,y-65);p+='0 g\n'}
 })
 let s='%PDF-1.4\n',r='xref\n0 7\n0000000000 65535 f \n'
 ;['/Type /Catalog /Pages 2 0 R','/Type /Pages /Kids [3 0 R] /Count 1','/Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /Font << /H 4 0 R /C 5 0 R >> >> /Contents 6 0 R','/Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold',wordMode?'/Type /Font /Subtype /Type1 /BaseFont /Helvetica':'/Type /Font /Subtype /Type1 /BaseFont /Courier-Bold','/Length '+p.length+' >>\nstream\n'+p+'endstream'].forEach((o,i)=>{r+=String(s.length).padStart(10,'0')+' 00000 n \n';s+=(i+1)+' 0 obj\n<< '+o+(i===5?'':' >>')+'\nendobj\n'})
 return new File([s+r+'trailer\n<< /Size 7 /Root 1 0 R >>\nstartxref\n'+s.length+'\n%%EOF\n'],wordMode?'Word-Problems-'+$('level').value+(answers?'-Answers':'')+'.pdf':answers?'Answer-Key.pdf':'Simple-Math.pdf',{type:'application/pdf'})
}
function save(f){let a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)}
$('download').onclick=()=>save(pdf())
$('share').onclick=async()=>{let f=pdf();try{if(navigator.canShare?.({files:[f]}))return await navigator.share({files:[f]})}catch(e){if(e.name==='AbortError')return}save(f);tell('PDF downloaded. Share it from your files.')}
function weekdays(){
 $('days').replaceChildren()
 ;['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].forEach((t,i)=>{let el=document.createElement('button');el.textContent=t.slice(0,2);el.title=t;el.style.padding='10px 0';el.className=days.includes(i)?'primary':'';el.style.margin='0';el.setAttribute('aria-pressed',days.includes(i));el.onclick=()=>{days=days.includes(i)?days.filter(d=>d!==i):days.concat(i);weekdays()};$('days').append(el)})
}
$('schedule').onclick=()=>{$('status').textContent='';$('summary').textContent=String(min).length+' digits · '+(25-sub)+' additions · '+sub+' subtractions ('+b+' with borrowing)';weekdays();$('modal').showModal()}
$('setup').onclick=async()=>{
 let t=$('time').value
 if(!days.length||!/^([01]\d|2[0-3]):[0-5]\d$/.test(t))return $('status').textContent='Select a day and valid time.'
 let data={MIN:min,SUB:sub,BORROW:b,TIME:t.replace(':',''),H:+t.slice(0,2),M:+t.slice(3),DAYS:days.join(' ')}
 try{let r=await fetch('./schedule.txt');if(!r.ok)throw Error();let s=(await r.text()).replace(/__([A-Z]+)__/g,(_,k)=>data[k]);if(!s.startsWith('#!/bin/bash'))throw Error()
 save(new File([s],'MathSchedule.sh',{type:'text/plain'}));$('status').textContent='Install the downloaded file on your Mac to activate this schedule.'}catch{$('status').textContent='Could not download. Check your connection and retry.'}
}
generate()

$('arithmetic').onclick=()=>switchMode(false)
$('words').onclick=()=>switchMode(true)
$('level').onchange=()=>{
 $('hint').textContent=['One step with numbers up to 20.','One step with two-digit numbers up to 100.','Two steps using both addition and subtraction.'][$('level').selectedIndex]
 makeStories()
}
