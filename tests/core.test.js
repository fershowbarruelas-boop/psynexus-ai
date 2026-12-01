const {test}=require('node:test');const assert=require('node:assert/strict');const p=require('../src/core.js');
test('three synthetic scenarios',()=>assert.equal(p.fixtures.length,3));
test('report preserves explicit safety expression and provenance',()=>{const r=p.report('safety','Integrativa',[0]);assert.equal(r.synthetic,true);assert.equal(r.clinicalUse,false);assert.equal(r.observations[0].safety,true);assert.equal(r.observations[0].reviewed,true);assert.equal(r.observations[1].reviewed,false);});
test('invalid selection rejected',()=>assert.throws(()=>p.report('unknown','TCC',[])));
test('no deception or risk score',()=>{const r=p.report('narrative','TCC',[]);assert.equal(r.observations.some(x=>'score'in x),false);});
