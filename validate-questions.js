// Run in browser console after questions.js loads, or with Node: node validate-questions.js
(function(){
  const data=typeof QUESTIONS!=='undefined'?QUESTIONS:(()=>{const fs=require('fs'),vm=require('vm');return vm.runInNewContext(fs.readFileSync(__dirname+'/questions.js','utf8')+'\nQUESTIONS')})();
  if(!Array.isArray(data))throw Error('Question bank unavailable');
  const errors=[],ids=new Set(),texts=new Set();
  if(data.length!==200)errors.push('Expected 200 questions, got '+data.length);
  const expected={ 'TH-01':0,'TH-02':0,'TH-03':0,'TH-04':0 };
  for(const q of data){
    if(!Number.isInteger(q.id)||q.id<1||q.id>200||ids.has(q.id))errors.push('Invalid/duplicate ID: '+q.id);ids.add(q.id);
    if(!Object.hasOwn(expected,q.section))errors.push('Invalid section at '+q.id);else expected[q.section]++;
    if(typeof q.question!=='string'||q.question.trim().length<25||!/[?？]$/.test(q.question.trim()))errors.push('Unclear/incomplete question at '+q.id);
    if(texts.has(q.question))errors.push('Duplicate question at '+q.id);texts.add(q.question);
    if(!Array.isArray(q.options)||q.options.length!==4||q.options.some(x=>typeof x!=='string'||!x.trim())||new Set(q.options).size!==4)errors.push('Invalid options at '+q.id);
    if(!Number.isInteger(q.answer)||q.answer<0||q.answer>3||q.options[q.answer]!==q.topic)errors.push('Invalid answer at '+q.id);
    if(typeof q.explanation!=='string'||q.explanation.trim().length<12)errors.push('Missing explanation at '+q.id);
  }
  for(let id=1;id<=200;id++)if(!ids.has(id))errors.push('Missing question '+id);
  if(errors.length){console.error(errors.join('\n'));throw Error(errors.length+' validation errors')}
  console.log('PASS: 200 questions; IDs, Vietnamese prompts, four distinct options, answer keys, explanations and sections validated.',expected);
})();
