import {test} from 'node:test';
import assert from 'node:assert/strict';
import {parseBoxWeight, parseWeightList, checkedBoxWeights,boxGroup,boxTotals,DEFAULT_GROUP_PATTERN} from './boxWeights.ts';

for (const input of ['9,12','9.12','912']) {
  test('Lectura de balanza '+input,()=>assert.equal(parseBoxWeight(input),9.12));
}
for (const input of ['0','-1','32,01','abc','1,0001']) {
  test('Rechaza '+input,()=>assert.throws(()=>parseBoxWeight(input)));
}
test('Admite exactamente 32 kg',()=>assert.equal(parseBoxWeight('32'),32));
test('Separa los errores del lote',()=>assert.deepEqual(parseWeightList('9,12 0 12 40'),{weights:[9.12,12],rejected:['0','40']}));
test('Evita duplicar identificadores',()=>assert.throws(()=>checkedBoxWeights([{id:'a',kg:1},{id:'a',kg:2}])));
test('Suma con precisión decimal',()=>assert.deepEqual(boxTotals([{id:'1',kg:0.1},{id:'2',kg:0.2}]),{boxes:2,kg:0.3}));
test('Reinicia el ciclo después de 45 cajas',()=>{
  assert.equal(boxGroup(44,DEFAULT_GROUP_PATTERN).cycle,0);
  assert.equal(boxGroup(45,DEFAULT_GROUP_PATTERN).cycle,1);
});
