const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const tabs=all('.tabs button')
function select(n){
 tabs.forEach((b,i)=>{
 b.setAttribute('aria-pressed',i===n)
 document.getElementById(b.getAttribute('aria-controls')).hidden=i!==n
 })
}
tabs.forEach((b,i)=>b.onclick=()=>select(i))
$('#example').onclick=()=>select(2)
const dialog=$('dialog'),v=$('video'),names=['Minecraft','Python']
let current,series
function play(i,auto=false){
 current=i;series=auto
 $('#title').textContent=names[i]
 $('#other').textContent=(i?'← ':'')+names[1-i]+(i?'':' →')
 $('#mode').textContent=auto?'Смотреть подряд · '+(i+1)+'/2':'Видео · 0'+(i+1)
 $('#error').hidden=true
 v.src='media/'+names[i].toLowerCase()+'.mp4'
 $('#error a').href=v.src
 if(!dialog.open)dialog.showModal()
 v.play().catch(()=>{})
}
v.onerror=()=>{if(v.hasAttribute('src'))$('#error').hidden=false}
all('.poster').forEach((b,i)=>b.onclick=()=>play(i))
$('#both').onclick=()=>play(0,true)
$('#other').onclick=()=>play(1-current,series)
v.onended=()=>{if(series&&!current)play(1,true)}
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
dialog.onclose=()=>{v.pause();v.removeAttribute('src');v.load()}
