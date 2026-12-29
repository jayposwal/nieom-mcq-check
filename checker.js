'use strict';
// CSV and tab-separated spreadsheet data. Quoted fields can span lines.
function parse(input) {
  const s=input.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n');
  const sep=s.split('\n',1)[0].includes('\t')?'\t':',';
  let rows=[], row=[], value='', quoted=false, closed=false, line=1, start=1;
  for(let i=0;i<=s.length;i++){
    const ch=i===s.length?'\n':s[i];
    if(quoted){
      if(ch==='"'){
        if(s[i+1]==='"'){value+='"';i++}
        else {quoted=false;closed=true}
      }else{value+=ch;if(ch==='\n')line++}
    }else if(ch===sep||ch==='\n'){
      row.push(value.trim());value='';closed=false;
      if(ch==='\n'){
        if(row.some(Boolean))rows.push({line:start,fields:row});
        row=[];start=++line;
      }
    }else if(ch==='"'&&!value&&!closed)quoted=true;
    else if(closed&&ch!==' ')throw Error('Check quotes on line '+line);
    else if(!closed)value+=ch;
  }
  if(quoted)throw Error('Unclosed quote starting on line '+start);
  return rows;
}
function normalize(t){
  return t.normalize('NFC').toLowerCase().replace(/[\u200b-\u200d\ufeff]/g,'')
    .replace(/[०-९]/g,c=>String(c.charCodeAt(0)-2406)).replace(/\s+/g,' ').trim()
}
function check(text){
  const rows=parse(text), header=rows.shift();
  const names=header?.fields.map(normalize)??[];
  const optionHeaders=names.slice(1,5).join('|');
  const letters=optionHeaders==='क|ख|ग|घ'?'कखगघ':'ABCD';
  if(names.length!==6||!['question','प्रश्न'].includes(names[0])||
      !['a|b|c|d','क|ख|ग|घ','1|2|3|4'].includes(optionHeaders)||!['answer','उत्तर'].includes(names[5]))
    throw Error('Use Question,A,B,C,D,Answer or प्रश्न,क,ख,ग,घ,उत्तर');
  if(!rows.length)throw Error('Add at least one question.');
  const seen=new Map(), issues=[];
  for(const {line,fields} of rows){
    const flag=(code,detail='')=>issues.push({line,code,detail});
    if(fields.length!==6){flag('columns',String(fields.length));continue}
    const [raw,...opts]=fields.map(normalize);
    // Require a complete key, never guess from the first letter of a word.
    const key=opts.pop().replace(/^\(\s*([a-dकखगघ1-4])\s*\)$/u,'$1');
    const index=['aक1','bख2','cग3','dघ4'].findIndex(group=>[...group].includes(key));
    const question=raw.replace(/[?？।]+$/u,'').trim();
    if(!question)flag('empty');
    const choices=new Map();
    opts.forEach((o,i)=>{
      const letter=letters[i];
      if(!o)flag('missing',letter);
      else if(choices.has(o))flag('repeated',choices.get(o)+' / '+letter);
      else choices.set(o,letter);
    });
    if(index<0)flag('invalid');
    else if(!opts[index])flag('blankKey',letters[index]);
    if(!question)continue;
    const current=opts[index], prev=seen.get(question);
    if(prev){
      flag('duplicate',String(prev.line));
      if(current&&prev.correct&&current!==prev.correct)flag('conflict',String(prev.correctLine));
      if(current&&!prev.correct){prev.correct=current;prev.correctLine=line}
    }else seen.set(question,{line,correct:current,correctLine:line});
  }
  return {total:rows.length, flagged:new Set(issues.map(x=>x.line)).size,issues};
}
if(typeof module!=='undefined')module.exports={check,parse};
