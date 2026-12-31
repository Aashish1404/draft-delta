const assert=require('node:assert/strict'), calculate=require('./core.js')
assert.deepEqual(calculate('a','a!'),[['span','a'],['ins','!']])
assert.equal(calculate('a  b','a b',true).length,3)
assert.throws(()=>calculate('',''))
for(const [a,b] of [['नमस्ते 12','नमस्ते 21'],['','abc'],['x x','x'],['a','']]){
 const diff=calculate(a,b)
 for(const [tag,input] of [['ins',a],['del',b]])
   assert.equal(diff.filter(t=>t[0]!==tag).map(t=>t[1]).join(''),input)
}
