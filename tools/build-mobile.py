from pathlib import Path
import base64
root=Path(__file__).resolve().parent.parent
outdir=root/'dist'
outdir.mkdir(exist_ok=True)
s=(root/'index.html').read_text()
for name in ['app','colour','custom','tracing']:
 js=(root/(name+'.js')).read_text()
 if name=='colour':js=js.replace("'colouring.png'","'data:image/png;base64,"+base64.b64encode((root/'colouring.png').read_bytes()).decode()+"'")
 if name=='app':js=js.replace("fetch('./schedule.txt')","fetch('data:text/plain;base64,"+base64.b64encode((root/'schedule.txt').read_bytes()).decode()+"')")
 if name=='tracing':js=js.replace("if(location.hash==='#tracing')","if(location.hash!=='#colouring')")
 s=s.replace('<script src="'+name+'.js"></script>','<script>'+js+'</script>')
assert 'id="sheetArea"' in s and 'id="mobileBack"' in s
outdir.joinpath('Simple-Math-Mobile.html').write_text(s)
out=outdir.joinpath('Simple-Math-Mobile.command')
out.write_bytes((root/'tools/launcher.txt').read_bytes()+s.encode())
out.chmod(0o755)
