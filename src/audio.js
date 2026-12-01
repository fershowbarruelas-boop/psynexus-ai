(function(root){
'use strict';
function analyze(samples, rate){
 if(!Number.isFinite(rate)||rate<8000||rate>192000||!samples.length||samples.length>rate*120)throw Error('Audio inválido o superior a 120 segundos');
 const size=Math.round(rate*.1), frames=[];let squares=0,peak=0,clipped=0;
 for(let i=0;i<samples.length;i+=size){let sum=0,max=0, crossings=0;const end=Math.min(i+size,samples.length);for(let j=i;j<end;j++){const x=samples[j];if(!Number.isFinite(x)||Math.abs(x)>1.01)throw Error('Muestra inválida');sum+=x*x;max=Math.max(max,Math.abs(x));if(Math.abs(x)>=.999)clipped++;if(j>i&&(x>=0)!=(samples[j-1]>=0))crossings++;}squares+=sum;peak=Math.max(peak,max);frames.push({startSeconds:i/rate,endSeconds:end/rate,rms:Math.sqrt(sum/(end-i)),peak:max,zeroCrossings:crossings});}
 const db=x=>x>0?20*Math.log10(x):null;
 return {version:'0.2.0',clinicalUse:false,sampleRate:rate,durationSeconds:samples.length/rate,rmsDbFS:db(Math.sqrt(squares/samples.length)),peakDbFS:db(peak),clippedFraction:clipped/samples.length,lowEnergyFraction:frames.filter(f=>f.rms<.01).reduce((s,f)=>s+f.endSeconds-f.startSeconds,0)/(samples.length/rate),lowEnergyThresholdDbFS:-40,frames,notice:'Características de señal, no emociones, silencio conversacional, engaño ni riesgo clínico. Dependen de la ganancia, ruido y dispositivo.'};
}
function demo(rate=16000){const a=new Float32Array(rate*6);for(let i=0;i<a.length;i++){const t=i/rate;a[i]=(t<2?.15:t<3?0:.35)*Math.sin(2*Math.PI*220*t);}return a;}
const api={analyze,demo};if(typeof module!=='undefined')module.exports=api;else root.Cortex=api;
})(globalThis);
