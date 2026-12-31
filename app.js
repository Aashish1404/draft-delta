const get=id=>document.getElementById(id)
const form=get('form'), result=get('result'), details=get('details')
function render(){
  details.replaceChildren()
  result.hidden=false
  try{
    get('summary').textContent=show()
    result.querySelector('nav').hidden=false
  }catch(error){
    details.replaceChildren()
    get('summary').textContent=error.message
    result.querySelector('nav').hidden=true
  }
}
form.onsubmit=e=>{e.preventDefault();render()}
form.oninput=()=>result.hidden=true
form.onreset=()=>result.hidden=true
get('demo').onclick=()=>{example();render()}
get('save').onclick=()=>{
  const link=document.createElement('a')
  link.href=URL.createObjectURL(new Blob([get('summary').innerText+'\n'+details.innerText],{type:'text/plain;charset=utf-8'}))
  link.download='report.txt'
  link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),1000)
}
function example(){
  get('original').value='The supplier shall deliver 50 units within 15 days. Payment is due on receipt.'
  get('revised').value='The supplier shall deliver 75 units within 10 working days. Payment is due after inspection.'
  get('spaces').checked=false
}
function show(){
  const changes=calculate(get('original').value,get('revised').value,get('spaces').checked)
  const counts={ins:0,del:0}
  for(const [tag,value] of changes){
    const el=document.createElement(tag)
    el.textContent=value
    if(tag!=='span'){
      counts[tag]++
      const visible=value.replace(/ /g,'·').replace(/\n/g,'↵\n').replace(/\t/g,'⇥')
      el.textContent=tag==='ins'?'[+'+visible+']':'[-'+visible+']'
    }
    details.append(el)
  }
  return counts.ins+counts.del?counts.ins+' additions · '+counts.del+' deletions (tokens)':'No differences'
}
