const $=id=>document.getElementById(id)
document.querySelectorAll('[data-i]').forEach(e=>e.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="'+e.dataset.i+'"/></svg>'))
let min=10,items=[],answers=false,sub,b,days=[1,2,3,4,5],timer
function tell(s){$('msg').textContent=s;clearTimeout(timer);timer=setTimeout(()=>$('msg').textContent='',3500)}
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
 $('title').textContent=answers?'Answer key':sub===0?'Addition':sub===25?'Subtraction':'Add and subtract'
 $('grid').innerHTML=items.map(([x,y,z])=>'<div class=sum>'+x+'<br>'+y+(answers?'<span>'+z+'</span>':'')+'</div>').join('')
}
$('two').onclick=()=>{min=10;generate()};$('three').onclick=()=>{min=100;generate()}
$('add').oninput=$('borrow').oninput=generate
$('gen').onclick=()=>{generate();tell('25 new questions ready')}
$('key').onclick=()=>{answers=!answers;render()}
$('printBtn').onclick=()=>window.print()
function pdf(){
 let p='BT /H 25 Tf 40 777 Td ('+$('title').textContent+') Tj ET BT /H 12 Tf 40 742 Td (Name) Tj 320 0 Td (Date) Tj ET 80 740 m 315 740 l 395 740 m 550 740 l S 1.3 w\n'
 items.forEach(([a,d,z],i)=>{
 let x=113+106*(i%5),y=673-135*Math.floor(i/5)
 function line(v,h){p+='BT /C 27 Tf '+(x-16.2*String(v).length)+' '+h+' Td ('+v+') Tj ET\n'}
 line(a,y);line(d,y-29);p+=(x-69)+' '+(y-37)+' m '+(x+3)+' '+(y-37)+' l S\n'
 if(answers){p+='0.71 0.10 0.36 rg ';line(z,y-65);p+='0 g\n'}
 })
 let s='%PDF-1.4\n',r='xref\n0 7\n0000000000 65535 f \n'
 ;['/Type /Catalog /Pages 2 0 R','/Type /Pages /Kids [3 0 R] /Count 1','/Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /Font << /H 4 0 R /C 5 0 R >> >> /Contents 6 0 R','/Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold','/Type /Font /Subtype /Type1 /BaseFont /Courier-Bold','/Length '+p.length+' >>\nstream\n'+p+'endstream'].forEach((o,i)=>{r+=String(s.length).padStart(10,'0')+' 00000 n \n';s+=(i+1)+' 0 obj\n<< '+o+(i===5?'':' >>')+'\nendobj\n'})
 return new File([s+r+'trailer\n<< /Size 7 /Root 1 0 R >>\nstartxref\n'+s.length+'\n%%EOF\n'],answers?'Answer-Key.pdf':'Simple-Math.pdf',{type:'application/pdf'})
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
