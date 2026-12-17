const fs=require('fs'), assert=require('assert')
class Element{
 children=[];classList={toggle(){}};lastChild={};style={};dataset={}
 setAttribute(k,v){this[k]=v}
 add(x){this.children.push(x)}
 append(...x){this.children.push(...x)}
 querySelectorAll(){return []}
}
const els={},document={getElementById:k=>els[k]??=new Element(),createElement:()=>new Element(),querySelectorAll:()=>[]},location={hash:'#tracing'},Image=Element,Option=Element
for(let [k,v] of Object.entries({add:40,borrow:80,level:'Beginner'}))document.getElementById(k).value=v
document.getElementById('level').selectedIndex=0
document.getElementById('focusLetter').value=''
eval(['app','colour','custom','tracing'].map(n=>fs.readFileSync(n+'.js','utf8')).join('\n;\n')+`
assert(tracing && $('mathPage').hidden)
assert.equal(pdf().name,'Tracing-Alphabet-both-dash.pdf')
$('words').onclick();assert(!tracing && wordMode)
$('trace').onclick();$('colour').onclick();assert(!tracing && colouring)
$('trace').onclick();$('arithmetic').onclick();assert(!tracing && !wordMode && !colouring)
console.log('Tab checks passed')
`)
