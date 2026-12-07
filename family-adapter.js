/* Local result -> shared durable family queue. No essays or raw answers leave this app. */
(() => {
 'use strict';
 const F=window.FamilyLearning,MAP=window.DEUTSCH_FAMILY_MAP;
 const unit=id=>id.replace(/^deutsch-klasse6\./,'deutsch-svetlana.');
 window.DeutschFamily={unit};
 const queued=new Set();let flight=null;
 async function enqueue(record){
  if(!record.family_context||!record.completed||queued.has(record.event_id))return;
  const lesson_id=unit(record.unit_id),registered=MAP.units[lesson_id];
  if(!registered||record.evidence.length!==registered.count)return;
  // Repeat practice stays visible locally; the server grants each stable lesson only once.
  const evidence=record.evidence.map(e=>({question_id:e.question_id,variant_id:e.variant_id,choice_id:e.first_try_correct?0:1,hints:e.hint_used?1:0}));
  const context={...record.family_context,lesson_id};
  context.event={schema_version:2,event_id:context.event_id,attempt_id:context.attempt_id,lesson_id,xp_epoch:context.xp_epoch,
   child_id:'svetlana',app_id:'deutsch-svetlana',material_version:record.material_version,event_type:'lesson_completed',device_time:record.completed_at,
   evidence,result:{task_count:evidence.length,answer_count:evidence.length,independent_correct:evidence.filter(e=>e.choice_id===0).length,
    hints:evidence.reduce((n,e)=>n+e.hints,0),completed:true,active_seconds:null}};
  await F.completeUnit(context,evidence);queued.add(record.event_id);
 }
 function reconcile(){
  if(flight)return flight;
  flight=(async()=>{await F.ready;if(!window.DeutschKlasse6)return;
   for(const record of window.DeutschKlasse6.getResults())await enqueue(record);
  })().catch(()=>{/* Original committed local results remain available for retry. */}).finally(()=>{flight=null;});
  return flight;
 }
 document.addEventListener('deutsch-klasse6:result',()=>reconcile());
 addEventListener('pageshow',reconcile);addEventListener('focus',reconcile);addEventListener('online',reconcile);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)reconcile();});
 setInterval(reconcile,15000);
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',reconcile,{once:true});else reconcile();
})();
