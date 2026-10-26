// Sửa nội dung các câu bị lỗi và chuẩn hóa phương án ngay khi tải trang.
const corrections={
25:["snap list","Muốn liệt kê các gói Snap đã cài, dùng lệnh nào?"],
27:["grep -E 'a|b' app.log","Muốn lọc dòng chứa a hoặc b bằng regex mở rộng trong app.log, dùng lệnh nào?"],
65:["cat a.txt | grep hi","Muốn dùng pipe để lọc dòng có chữ hi trong a.txt, dùng lệnh nào?"],
66:["echo hi | tee a.txt","Muốn vừa hiển thị chữ hi vừa ghi vào a.txt, dùng lệnh nào?"],
82:["tar -tzf out.tar.gz","Muốn xem danh sách tệp trong out.tar.gz mà không giải nén, dùng lệnh nào?"],
85:["less intro.txt","Muốn xem nội dung intro.txt theo từng trang, dùng lệnh nào?"],
86:["sort fruits.txt | uniq -c","Muốn sắp xếp fruits.txt rồi đếm số lần xuất hiện của mỗi dòng, dùng lệnh nào?"],
87:["tail -n 5 app.log","Muốn xem 5 dòng cuối của app.log, dùng lệnh nào?"],
88:["bash hello.sh","Muốn chạy hello.sh bằng Bash mà không cần quyền thực thi, dùng lệnh nào?"],
89:["sort fruits.txt | uniq -c","Muốn đếm các dòng trùng nhau sau khi sắp xếp fruits.txt, dùng lệnh nào?"],
199:["./backup.sh >> backup.log 2>&1","Muốn nối stdout và stderr của backup.sh vào backup.log, dùng lệnh nào?"]
};
const original=QUESTIONS.map(q=>({...q}));
for(const q of QUESTIONS){
 const fix=corrections[q.id];
 if(fix){q.topic=fix[0];q.question=fix[1]}
 else {q.question=q.question.replace(/\. Chọn lệnh hoặc khái niệm phù hợp:$/,". Chọn đáp án đúng:")}
 const alternatives=original.filter(x=>x.section===q.section&&x.id!==q.id).map(x=>(corrections[x.id]||[x.topic])[0]);
 const distractors=[];
 for(let i=0;i<alternatives.length&&distractors.length<3;i++){
   const t=alternatives[(q.id*11+i*7)%alternatives.length];
   if(t!==q.topic&&!distractors.includes(t))distractors.push(t);
 }
 if(distractors.length===3){
   distractors.splice(q.answer,0,q.topic);
   q.options=distractors;
 }
 q.explanation=q.topic+" — "+q.explanation.replace(/^Đáp án [A-D]: /,"").replace(/^.*?\. /,"");
}

const $=id=>document.getElementById(id),KEY='linux-ghk-progress-v1';let saved={};try{saved=JSON.parse(localStorage.getItem(KEY))||{}}catch{}let list=[],index=0;const ABCD=['A','B','C','D'];function save(){localStorage.setItem(KEY,JSON.stringify(saved))}function rebuild(){const section=$('section').value,mode=$('mode').value;list=QUESTIONS.filter(q=>(section==='all'||q.section===section)&&(mode!=='wrong'||(saved[q.id]!==undefined&&saved[q.id]!==q.answer)));index=Math.min(index,Math.max(0,list.length-1));render()}function render(){let done=list.filter(q=>saved[q.id]!==undefined),correct=done.filter(q=>saved[q.id]===q.answer).length;$('total').textContent=list.length;$('done').textContent=done.length;$('correct').textContent=correct;$('rate').textContent=done.length?Math.round(correct/done.length*100)+'%':'0%';$('bar').style.width=(list.length?100*done.length/list.length:0)+'%';$('prev').disabled=index===0;$('next').disabled=index>=list.length-1;$('position').textContent=list.length?(index+1)+' / '+list.length:'0 / 0';let q=list[index];$('answers').replaceChildren();$('feedback').replaceChildren();if(!q){$('prompt').textContent='Không có câu hỏi phù hợp.';$('topic').textContent='';$('number').textContent='';return}$('topic').textContent=q.section;$('number').textContent='Câu '+q.id;$('prompt').textContent=q.question;q.options.forEach((option,i)=>{let b=document.createElement('button');b.className='option';let a=document.createElement('span');a.className='letter';a.textContent=ABCD[i];let t=document.createElement('span');t.textContent=option;b.append(a,t);if(saved[q.id]!==undefined){b.disabled=true;if(i===q.answer)b.classList.add('right');if(saved[q.id]===i&&i!==q.answer)b.classList.add('wrong')}b.onclick=()=>{saved[q.id]=i;save();render()};$('answers').append(b)});if(saved[q.id]!==undefined){let x=document.createElement('div');x.className='note';x.textContent=(saved[q.id]===q.answer?'✓ Chính xác. ':'✗ Chưa đúng. Đáp án '+ABCD[q.answer]+'. ')+q.explanation.replace(/^Đáp án [A-D]: /,'');$('feedback').append(x)}}$('section').onchange=()=>{index=0;rebuild()};$('mode').onchange=()=>{index=0;rebuild()};$('prev').onclick=()=>{if(index>0){index--;render()}};$('next').onclick=()=>{if(index<list.length-1){index++;render()}};$('reset').onclick=()=>{if(!confirm('Xóa tiến độ phần đang chọn?'))return;const s=$('section').value;QUESTIONS.filter(q=>s==='all'||q.section===s).forEach(q=>delete saved[q.id]);save();index=0;rebuild()};rebuild();