const characters=['My Melody','Stitch','Dinosaur','Unicorn','Rocket']
const sheet=new Image()
let current=0, colouring=false
function selectPicture(i){
 current=i
 for(const [j,button] of [...$('choices').children,...$('results').children].entries())button.setAttribute('aria-pressed',i===j)
 $('pictureName').textContent=characters[i]
 $('drawing').setAttribute('aria-label',characters[i]+' colouring page')
 if(i>=5){
  $('drawing').getContext('2d').drawImage($('results').children[i-5].firstChild,0,0)
  return
 }
 if(i>=2)i++
 if(sheet.naturalWidth){
  const ctx=$('drawing').getContext('2d')
  ctx.fillStyle='white'
  ctx.fillRect(0,0,1024,1024)
  ctx.imageSmoothingQuality='high'
  ctx.drawImage(sheet,i%3*512,Math.floor(i/3)*512,512,512,0,0,1024,1024)
 }
}
characters.forEach((name,i)=>{
 const btn=document.createElement('button')
 const icon=document.createElement('span')
 const tile=i>=2?i+1:i
 icon.style.backgroundPosition=(tile%3*50)+'% '+Math.floor(tile/3)*100+'%'
 btn.append(icon,name)
 btn.onclick=()=>selectPicture(i)
 $('choices').append(btn)
})
sheet.onload=()=>{
 for(const el of $('choices').querySelectorAll('span'))el.style.backgroundImage='url("'+sheet.src+'")'
 selectPicture(current)
}
sheet.onerror=()=>tell('Could not load the drawings. Reopen the page to try again.')
sheet.src='colouring.png'
function artMode(on){
 if(typeof exitTracing==="function")exitTracing()
 colouring=on
 $('colour').setAttribute('aria-pressed',on)
 for(const id of ['settings','key','mathPage'])$(id).hidden=on
 for(const id of ['palette','colourPage','pictureName'])$(id).hidden=!on
 if(on){
  $('schedule').hidden=true
  for(const id of ['words','arithmetic'])$(id).setAttribute('aria-pressed',false)
  selectPicture(current)
 }
}
$('colour').onclick=()=>artMode(true)


// Embed only the selected picture in the A4 PDF.
function colouringPDF(){
 const jpg=atob($('drawing').toDataURL('image/jpeg',.98).split(',')[1])
 const draw='q 526 0 0 526 35 158 cm /Pic Do Q\n'
 const parts=['<< /Type /Catalog /Pages 2 0 R >>','<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
 '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Pic 4 0 R >> >> /Contents 5 0 R >>',
 '<< /Type /XObject /Subtype /Image /Width 1024 /Height 1024 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jpg.length+' >>\nstream\n'+jpg+'\nendstream',
 '<< /Length '+draw.length+' >>\nstream\n'+draw+'endstream']
 let body='%PDF-1.4\n',xref='xref\n0 6\n0000000000 65535 f \n'
 parts.forEach((part,i)=>{xref+=String(body.length).padStart(10,'0')+' 00000 n \n';body+=(i+1)+' 0 obj\n'+part+'\nendobj\n'})
 body+=xref+'trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n'+body.length+'\n%%EOF\n'
 return new File([Uint8Array.from(body,c=>c.charCodeAt(0))],characters[current].replace(/[^a-zA-Z0-9]+/g,'-')+'-Colouring.pdf',{type:'application/pdf'})
}
