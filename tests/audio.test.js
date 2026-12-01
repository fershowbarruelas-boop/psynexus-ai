const test=require('node:test'),assert=require('node:assert/strict'),{analyze,demo}=require('../src/audio.js');
test('synthetic duration and low energy',()=>{const r=analyze(demo(),16000);assert.equal(r.durationSeconds,6);assert.ok(Math.abs(r.lowEnergyFraction-1/6)<1e-8);assert.equal(r.frames.length,60);assert.equal(r.clinicalUse,false);});
test('zero signal',()=>{const r=analyze(new Float32Array(8000),8000);assert.equal(r.rmsDbFS,null);assert.ok(Math.abs(r.lowEnergyFraction-1)<1e-12);});
test('full scale signal',()=>{const r=analyze(new Float32Array(8000).fill(1),8000);assert.equal(r.rmsDbFS,0);assert.equal(r.clippedFraction,1);});
test('invalid values',()=>{assert.throws(()=>analyze([NaN],16000));assert.throws(()=>analyze([],16000));assert.throws(()=>analyze([0],0));});
test('duration limit',()=>assert.throws(()=>analyze(new Float32Array(8000*121),8000)));
test('partial frame weighted duration',()=>{const r=analyze(new Float32Array(801),8000);assert.equal(r.frames.length,2);assert.ok(Math.abs(r.lowEnergyFraction-1)<1e-12);});
