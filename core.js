function calculate(a,b,compact=false){
  function tokens(text){
    if(text.length>100000) throw Error('Use a shorter excerpt.')
    return (compact?text.trim().replace(/\s+/gu,' '):text).match(/[\p{L}\p{M}\p{N}_]+|\s+|./gu)||[]
  }
  const x=tokens(a), y=tokens(b)
  if(!x.length&&!y.length) throw Error('Enter at least one version.')
  if(Math.max(x.length,y.length)>3000) throw Error('Compare shorter sections of up to 3,000 tokens each.')
  // Longest common subsequence lengths for each pair of suffixes.
  const dp=Array.from({length:x.length+1},()=>new Uint16Array(y.length+1))
  for(let i=x.length-1;i>=0;i--)
    for(let j=y.length-1;j>=0;j--)
      dp[i][j]=x[i]===y[j]?1+dp[i+1][j+1]:Math.max(dp[i+1][j],dp[i][j+1])
  const out=[]
  let i=0,j=0
  while(i<x.length||j<y.length){
    if(x[i]===y[j]){out.push(['span',x[i++]]);j++}
    else if(i<x.length&&(j===y.length||dp[i+1][j]>=dp[i][j+1])) out.push(['del',x[i++]])
    else out.push(['ins',y[j++]])
  }
  return out
}
if(typeof module!=='undefined') module.exports=calculate
