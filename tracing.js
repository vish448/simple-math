// Single-stroke cursive masters. The common join is at height 44.
const oval='M0 44 C7 37 11 26 20 26 C27 26 26 34 23 30 C16 18 3 37 8 48 C13 58 23 48 24 35'
const loop='M0 44 C13 32 30 2 19 0 C8 -1 8 35 10 44'
const hump='M0 44 C7 36 9 23 10 27 L10 52 C11 36 24 14 24 35 L24 46'
const out=' C24 55 28 53 32 44'
const cursiveMaster={
a:oval+' L24 27 L24 46'+out,
b:loop+' C14 60 28 50 26 32 C24 19 13 34 26 36 C31 37 31 39 32 44',
c:'M0 44 C8 35 14 24 21 26 C29 29 21 37 20 30 C17 17 1 44 12 51 C19 55 27 49 32 44',
d:oval+' L24 0 L24 46'+out,
e:'M0 44 C6 37 23 39 21 29 C19 20 4 31 9 45 C13 56 25 52 32 44',
f:'M0 44 C11 34 31 0 20 0 C9 0 12 37 12 65 C12 93 32 66 13 52 C19 53 27 49 32 44',
g:oval+' L24 27 L24 61 C24 88 0 78 12 65 C18 59 26 51 32 44',
h:loop+' L10 52 C12 32 24 15 24 35 L24 46'+out,
i:'M0 44 C7 36 15 20 15 28 L15 44 C15 56 24 54 32 44 M15 14 L15 15',
j:'M0 44 C9 35 20 17 20 31 L20 62 C20 88 -2 78 8 66 C16 57 26 50 32 44 M20 14 L20 15',
k:loop+' L10 52 C11 31 26 19 25 31 C24 42 10 40 14 38 C22 35 20 64 32 44',
l:loop+' C12 57 23 53 32 44',
m:'M0 44 C5 37 6 23 6 27 L6 52 C7 30 16 16 16 36 L16 52 C17 31 26 15 26 36 L26 46 C26 54 29 54 32 44',
n:hump+out,
o:'M0 44 C6 36 12 26 18 26 C3 26 5 54 17 52 C29 51 28 26 18 26 C10 26 17 38 25 34 C30 32 31 41 32 44',
p:'M0 44 C6 36 10 22 10 27 L10 77 L10 43 C14 21 28 21 25 39 C23 54 15 53 14 49 C13 45 21 59 32 44',
q:oval+' L24 27 L24 76 C35 66 35 54 24 52 C27 51 30 47 32 44',
r:'M0 44 C9 35 16 20 11 26 C6 34 25 29 24 27 C22 42 20 65 32 44',
s:'M0 44 C8 37 14 28 16 25 C14 36 31 46 16 51 C9 54 4 48 9 46 C14 45 18 59 32 44',
t:'M0 44 C8 36 15 17 15 6 L15 42 C15 57 24 54 32 44 M5 26 L25 26',
u:'M0 44 C7 37 10 22 10 27 L10 44 C10 61 24 50 24 26 L24 46'+out,
v:'M0 44 C8 19 11 22 13 43 C14 64 25 43 24 29 C23 21 16 35 28 33 L32 44',
w:'M0 44 C5 32 6 24 6 27 L6 43 C6 61 16 49 16 26 L16 43 C16 62 27 46 26 30 C26 21 19 34 29 34 L32 44',
x:'M0 44 C8 19 12 24 17 40 C22 56 27 54 32 44 M27 26 L5 52',
y:'M0 44 C7 37 10 22 10 27 L10 44 C10 61 24 50 24 26 L24 61 C24 88 0 78 12 65 C18 59 26 51 32 44',
z:'M0 44 C8 25 15 23 23 28 L9 50 C22 39 29 53 23 67 C15 86 1 77 11 67 L32 44',
A:'M0 50 C6 56 10 46 15 24 C23 -11 29 -7 29 20 L29 42 C29 54 35 54 39 45 M5 33 C11 27 25 34 34 29',
B:'M0 17 C-5 0 34 -8 34 10 C34 22 13 28 14 23 C15 19 39 19 35 37 C32 56 4 56 4 46 C4 41 11 41 12 31 L12 6',
C:'M27 14 C39 13 36 -6 19 2 C1 10 -3 52 16 52 C25 52 31 45 33 38',
D:'M0 14 C-3 -5 37 -9 35 22 C34 53 0 59 2 46 C3 40 10 47 11 32 L11 6',
E:'M26 13 C39 8 29 -4 16 2 C2 8 5 26 18 22 C25 19 2 20 3 39 C4 57 25 55 33 40',
F:'M0 13 C2 -9 28 11 37 1 M20 5 L16 39 C14 58 -2 54 1 43 M6 28 C13 24 20 29 28 24',
G:'M27 13 C39 9 34 -7 18 3 C-1 17 1 60 19 47 C25 43 29 30 28 25 L27 56 C26 78 1 72 11 60 L37 44',
H:'M1 14 C-2 -4 15 -7 12 16 L7 52 M2 33 C18 20 38 29 35 5 C33 -10 28 11 28 28 L28 44 C28 55 34 53 39 45',
I:'M3 31 C19 26 35 0 24 0 C14 0 23 38 15 48 C8 58 -4 47 4 41 C12 36 22 59 34 43',
J:'M1 27 C15 26 35 0 24 0 C16 0 25 48 20 62 C14 82 -6 71 5 59 C13 51 23 55 34 43',
K:'M0 14 C-3 -4 14 -7 12 16 L8 52 M37 2 C26 -5 24 26 10 28 C27 21 23 68 39 45',
L:'M1 35 C23 30 39 0 24 0 C8 0 19 46 4 51 C-4 54 0 37 16 46 C27 53 31 54 37 44',
M:'M0 16 C8 -9 12 -1 10 17 L6 52 C10 29 23 -20 22 10 L20 50 C25 19 37 -18 35 11 L33 41 C32 53 36 55 40 45',
N:'M0 16 C6 -7 14 -6 11 17 L6 52 M11 6 C15 18 20 43 28 52 C26 36 29 -9 38 2',
O:'M23 3 C5 -4 -5 53 15 52 C34 51 43 -3 23 1 C11 3 22 25 37 18',
P:'M1 17 C-3 1 34 -11 34 14 C34 30 15 32 15 26 M13 6 C11 25 12 52 2 52',
Q:'M23 3 C5 -4 -5 53 15 52 C34 51 43 -3 23 1 C11 3 22 25 37 18 M6 49 C17 31 27 64 38 45',
R:'M1 17 C-3 1 34 -11 34 13 C34 27 14 30 14 25 C29 20 23 66 38 45 M13 6 C11 25 12 52 2 52',
S:'M29 13 C42 6 28 -6 15 3 C-6 20 40 27 27 45 C17 60 -5 49 4 36 C8 31 14 34 13 38',
T:'M0 13 C2 -9 28 11 37 1 M21 5 L17 39 C15 58 -2 54 1 43',
U:'M1 15 C5 -6 15 -5 12 15 L8 40 C5 61 26 54 32 2 L29 42 C28 55 35 54 39 44',
V:'M0 13 C4 -9 14 -2 13 16 L12 45 C12 65 34 29 35 8 C36 -6 25 0 30 14',
W:'M0 14 C5 -5 11 -5 9 16 L7 42 C5 67 19 44 22 8 L20 41 C18 68 36 42 38 7 C39 -6 30 2 34 13',
X:'M0 13 C5 -8 14 -2 18 24 C22 49 29 61 37 44 M34 6 C31 -9 24 11 18 24 C9 45 6 57 0 49',
Y:'M0 14 C6 -6 14 -4 11 14 L8 32 C5 52 28 43 32 2 L26 55 C23 80 -6 71 7 58 C13 52 24 55 37 43',
Z:'M0 13 C5 -8 19 12 33 1 L3 50 C13 39 23 59 34 45 M11 27 L27 25'
}
const scriptPath=(ch,offset=0)=>cursiveMaster[ch].replace(/(-?\d+) (-?\d+)/g,(_,x,y)=> (+x+offset+(52-y)*.22).toFixed(2)+' '+y)

let cursive=false,joined=false
const practiceWords=['sun','hill','play','smile','kind','leaf','happy']
// Centre-line handwriting paths. Cap line 0, x-height 26, baseline 52, descender 78.
const alphabetInk={
A:'M1 52 L19 0 L37 52 M8 33 L30 33',
B:'M3 52 L3 0 L18 0 C38 0 38 25 18 25 L3 25 M18 25 C41 25 41 52 18 52 L3 52',
C:'M35 7 C20 -10 2 3 2 26 C2 49 20 62 35 45',
D:'M3 52 L3 0 L13 0 C43 0 43 52 13 52 L3 52',
E:'M34 0 L3 0 L3 52 L34 52 M3 25 L27 25',
F:'M3 52 L3 0 L34 0 M3 25 L27 25',
G:'M35 8 C25 -8 2 0 2 26 C2 51 22 59 35 46 L35 28 L21 28',
H:'M3 0 L3 52 M35 0 L35 52 M3 26 L35 26',
I:'M6 0 L32 0 M19 0 L19 52 M6 52 L32 52',
J:'M7 0 L34 0 M28 0 L28 39 C28 56 3 56 3 39',
K:'M3 0 L3 52 M35 0 L3 29 M14 19 L36 52',
L:'M3 0 L3 52 L34 52',
M:'M1 52 L1 0 L19 32 L37 0 L37 52',
N:'M3 52 L3 0 L35 52 L35 0',
O:'M19 0 C-4 0 -4 52 19 52 C42 52 42 0 19 0',
P:'M3 52 L3 0 L18 0 C40 0 40 27 18 27 L3 27',
Q:'M19 0 C-4 0 -4 52 19 52 C42 52 42 0 19 0 M23 39 L38 57',
R:'M3 52 L3 0 L18 0 C40 0 40 26 18 26 L3 26 M17 26 L36 52',
S:'M34 7 C23 -7 3 1 4 14 C5 29 35 22 35 39 C35 54 12 57 2 45',
T:'M1 0 L37 0 M19 0 L19 52',
U:'M3 0 L3 35 C3 58 35 58 35 35 L35 0',
V:'M1 0 L19 52 L37 0',
W:'M0 0 L9 52 L19 19 L29 52 L38 0',
X:'M2 0 L36 52 M36 0 L2 52',
Y:'M1 0 L19 26 L37 0 M19 26 L19 52',
Z:'M2 0 L36 0 L2 52 L36 52',
a:'M31 39 C31 22 6 22 6 39 C6 56 31 56 31 39 M31 26 L31 52',
b:'M7 0 L7 52 M7 39 C7 22 32 22 32 39 C32 56 7 56 7 39',
c:'M30 30 C21 20 7 28 7 39 C7 51 21 57 30 48',
d:'M31 39 C31 22 6 22 6 39 C6 56 31 56 31 39 M31 0 L31 52',
e:'M6 39 L31 39 C31 22 6 21 6 39 C6 52 20 56 29 48',
f:'M30 4 C24 -4 14 0 14 12 L14 52 M5 26 L27 26',
g:'M31 39 C31 22 6 22 6 39 C6 56 31 56 31 39 M31 26 L31 64 C31 81 12 81 6 72',
h:'M7 0 L7 52 M7 39 C7 22 31 22 31 38 L31 52',
i:'M19 14 L19 15 M19 26 L19 52',
j:'M24 14 L24 15 M24 26 L24 65 C24 79 13 81 7 74',
k:'M8 0 L8 52 M30 26 L8 43 M17 36 L32 52',
l:'M19 0 L19 52',
m:'M1 26 L1 52 M1 37 C1 22 19 22 19 36 L19 52 M19 37 C19 22 37 22 37 36 L37 52',
n:'M7 26 L7 52 M7 39 C7 22 31 22 31 38 L31 52',
o:'M19 26 C2 26 2 52 19 52 C36 52 36 26 19 26',
p:'M7 26 L7 78 M7 39 C7 22 32 22 32 39 C32 56 7 56 7 39',
q:'M31 39 C31 22 6 22 6 39 C6 56 31 56 31 39 M31 26 L31 78 L37 72',
r:'M10 26 L10 52 M10 39 C10 29 20 24 28 27',
s:'M29 30 C22 23 8 26 9 33 C10 40 30 37 30 45 C30 53 15 55 7 48',
t:'M15 9 L15 43 C15 53 23 54 29 49 M6 26 L27 26',
u:'M7 26 L7 40 C7 56 31 56 31 39 M31 26 L31 52',
v:'M6 26 L19 52 L32 26',
w:'M1 26 L10 52 L19 33 L28 52 L37 26',
x:'M7 26 L31 52 M31 26 L7 52',
y:'M6 26 L19 52 M32 26 L8 78',
z:'M7 26 L31 26 L7 52 L31 52'
}
let tracing=false, traceCase='both', traceStyle='dash'
const letters='ABCDEFGHIJKLMNOPQRSTUVWXYZ'
function practiceSheet(mode,focus,style){
 const mirror=style==='raised', dashed=style==='dash'
 const ink='#352735',pink='#aa2358', blue='#8aaabc'
 let svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 848" role="img" aria-label="Alphabet handwriting practice">'
 let stream='q 0.992 0 0 -0.992 0 841.89 cm 1 J 1 j\n'
 const rgb=color=>color.slice(1).match(/../g).map(h=>(parseInt(h,16)/255).toFixed(3)).join(' ')
 function label(x,y,size,str,bold=false,color=ink){
  svg+='<text x="'+x+'" y="'+y+'" font-family="Arial,sans-serif" font-size="'+size+'" font-weight="'+(bold?700:400)+'" fill="'+color+'">'+str+'</text>'
  stream+=rgb(color)+' rg BT /'+(bold?'B':'R')+' '+size+' Tf 1 0 0 -1 '+x+' '+y+' Tm ('+str+') Tj ET\n'
 }
 function stroke(path,color,width,pattern='',x=0,y=0){
  svg+='<path transform="translate('+x+' '+y+')" d="'+path+'" fill="none" stroke="'+color+'" stroke-width="'+width+'" stroke-linecap="round" stroke-linejoin="round" '+(pattern?'stroke-dasharray="'+pattern+'"':'')+'/>'
  stream+='q 1 0 0 1 '+x+' '+y+' cm '+rgb(color)+' RG '+width+' w ['+pattern+'] 0 d '
  for(const [,op,numbers] of path.matchAll(/([MLC])([^MLC]+)/g))stream+=numbers.trim()+' '+op.toLowerCase()+' '
  stream+='S Q\n'
 }
 const pair=c=>mode==='both'?c+c.toLowerCase():mode==='upper'?c:c.toLowerCase()
 const title=joined?'Cursive words':cursive?(focus?'Cursive '+pair(focus):{both:'Cursive pairs',upper:'Cursive capitals',lower:'Cursive lowercase'}[mode]):focus?'Practise '+pair(focus):({both:'Alphabet pairs',upper:'Uppercase letters',lower:'Lowercase letters'})[mode]
 label(34,42,24,title,true)
 label(326,40,11,'Name');stroke('M360 42 L467 42',blue,0.9)
 label(480,40,11,'Date');stroke('M508 42 L566 42',blue,0.9)
 label(35,68,12,mirror?'BACK OF SHEET   /   Press the letters with a rounded stylus, then turn the paper over.':dashed&&joined?'Read the first word. Trace the next one, then write it on your own.':dashed&&cursive?'Follow the curves and loops. Keep a gentle slant as you write.':dashed?'Trace each letter. Rest it on the lower blue line. Let tails reach down to the pink line.':'GROOVE GUIDE   /   Press along each letter with a rounded stylus before tracing.',true,pink)
 if(mirror){svg+='<g transform="translate(600 0) scale(-1 1)">';stream+='q -1 0 0 1 600 0 cm\n'}
 for(let row=0;row<7;row++){
  const y=94+row*102
  for(const dy of [0,26,52,78]){
   const outer=dy===0||dy===78
   stroke('M34 '+(y+dy)+' L566 '+(y+dy),outer?'#cf839d':blue,outer?1.65:0.8)
  }
  if(joined){
   const path=[...practiceWords[row]].map((ch,k)=>scriptPath(ch,k*32)).join(' ')
   stroke(path,ink,2.1,'',42,y)
   stroke(path,dashed?'#596070':ink,2,dashed?'2.6 4.1':'',220,y)
   continue
  }
  const line=focus?focus.repeat(3):letters.slice(row*4,row*4+4)
  ;[...line].forEach((c,i)=>{
   const chars=mode==='both'?pair(c):pair(c).repeat(2)
   ;[...chars].forEach((ch,j)=>{
    const sample=focus&&i===0&&(j===0||mode==='both')
    if(cursive){
     stroke(scriptPath(ch),sample?ink:dashed?'#596070':'#373b45',dashed?2.1:1.7,dashed&&!sample?'2.6 4.1':'',46+133*i+61*j,y)
     return
    }
    stroke(alphabetInk[ch],sample?ink:dashed?'#596070':'#373b45',dashed?2.65:1.8,dashed&&!sample?'4 5':'',55+133*i+53*j,y)
   })
  })
 }
 if(mirror){svg+='</g>';stream+='Q\n'}
 label(35,814,11,joined||focus?'Use the empty space at the end of each row to write by yourself.':'Try writing your favourite letters in the last two spaces.',false,ink)
 label(491,814,11,'Simple Math',true,pink)
 return {svg:svg+'</svg>',stream:stream+'Q\n'}
}
function tracingPDF(){
 const focus=$('focusLetter').value
 const {stream}=practiceSheet(traceCase,focus,traceStyle)
 const objects=['<< /Type /Catalog /Pages 2 0 R >>','<< /Type /Pages /Count 1 /Kids [3 0 R] >>',
 '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /Font << /R 4 0 R /B 5 0 R >> >> /Contents 6 0 R >>',
 '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>','<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>',
 '<< /Length '+stream.length+' >>\nstream\n'+stream+'endstream']
 let pdf='%PDF-1.4\n',table='xref\n0 7\n0000000000 65535 f \n'
 objects.forEach((obj,i)=>{table+=String(pdf.length).padStart(10,'0')+' 00000 n \n';pdf+=(i+1)+' 0 obj\n'+obj+'\nendobj\n'})
 return new File([pdf+table+'trailer\n<< /Size 7 /Root 1 0 R >>\nstartxref\n'+pdf.length+'\n%%EOF\n'],(joined?'Cursive-Words':(cursive?'Cursive-':'Tracing-')+(focus||'Alphabet'))+'-'+(joined?'lower':traceCase)+'-'+traceStyle+'.pdf',{type:'application/pdf'})
}
function drawTrace(){
 const focus=$('focusLetter').value
 $('traceSheet').innerHTML=practiceSheet(traceCase,focus,traceStyle).svg
 $('caseText').textContent={both:'Uppercase and lowercase',upper:'Uppercase only',lower:'Lowercase only'}[traceCase]
 $('tactile').textContent={
 dash:'Trace with a pencil. For a texture you can feel, choose a solid or mirrored guide.',
 groove:'Adult setup • Print on cardstock your printer supports. Lay it face up on craft foam. Press along each letter with a rounded embossing stylus. Trace the grooves on this side.',
 raised:'Adult setup • The letters are backwards on purpose. Print on supported cardstock. Place it ink side up on craft foam, press along the letters with a rounded embossing stylus, then flip left to right. The raised letters face forward on the blank side. The coloured lines stay on the back.'
 }[traceStyle]
}
function exitTracing(){
 tracing=false
 $('trace').setAttribute('aria-pressed','false')
 $('tracePanel').hidden=$('traceSheet').hidden=true
}
$('trace').onclick=()=>{
 artMode(false)
 tracing=true
 for(const id of ['arithmetic','words'])$(id).setAttribute('aria-pressed','false')
 for(const id of ['settings','mathPage','schedule','key'])$(id).hidden=true
 $('trace').setAttribute('aria-pressed','true')
 $('tracePanel').hidden=$('traceSheet').hidden=false
 drawTrace()
}
for(const c of letters)$('focusLetter').add(new Option('Letter '+c+' / '+c.toLowerCase(),c))
$('focusLetter').onchange=drawTrace
for(const btn of $('cases').children)btn.onclick=()=>{
 traceCase=btn.dataset.case
 for(const el of $('cases').children){
  el.classList.toggle('on',el===btn)
  el.setAttribute('aria-pressed',el===btn)
 }
 drawTrace()
}
$('styles').onchange=e=>{traceStyle=e.target.value;drawTrace()}
$('printTrace').onclick=()=>window.print()
if(location.hash==='#colouring')artMode(true)
if(location.hash==='#tracing')$('trace').onclick()

$('mobilePreview').onclick=()=>$('sheetArea').scrollIntoView({block:'start'})
$('mobileBack').onclick=()=>document.querySelector('nav').scrollIntoView({block:'start'})

function changeWriting(on){
 cursive=on
 joined=on&&$('joined').checked
 $('joinedLabel').hidden=!on
 $('alphabetOptions').hidden=joined
 for(const btn of $('writing').children){
  const selected=(btn.id==='cursive')===on
  btn.classList.toggle('on',selected)
  btn.setAttribute('aria-pressed',selected)
 }
 drawTrace()
}
for(const btn of $('writing').children)btn.onclick=()=>changeWriting(btn.id==='cursive')
$('joined').onchange=()=>changeWriting(true)
