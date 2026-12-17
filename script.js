(function(){
var info={
front:["Front end","The part the user sees and touches: layout, text, buttons and forms. It runs in the browser and sends requests to the back end.","Tools: HTML, CSS, Bootstrap, JavaScript."],
back:["Back end","The server code that receives requests, applies rules such as logging in, and decides what data to send back.","Tools: server languages such as Node.js, PHP or Python, plus an API."],
db:["Database","Where information is stored permanently, such as users, orders and posts. The back end reads and writes it.","Tools: MySQL, PostgreSQL, MongoDB."]};
var btns=document.querySelectorAll('.layer');
function show(k){document.getElementById('layerTitle').textContent=info[k][0];document.getElementById('layerText').textContent=info[k][1];document.getElementById('layerTech').textContent=info[k][2];
btns.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.k===k)})}
btns.forEach(function(b){b.addEventListener('click',function(){show(b.dataset.k)})});
show('front');

var demo=document.getElementById('cssdemo');
document.getElementById('rad').addEventListener('input',function(e){document.getElementById('radv').textContent=e.target.value;demo.querySelectorAll('div').forEach(function(d){d.style.borderRadius=e.target.value+'px'})});
document.getElementById('gap').addEventListener('input',function(e){document.getElementById('gapv').textContent=e.target.value;demo.style.gap=e.target.value+'px'});
document.getElementById('dir').addEventListener('change',function(e){demo.style.flexDirection=e.target.value});

var tasks=[{text:'Finish portfolio',done:false}],list=document.getElementById('todo'),input=document.getElementById('task');
function render(){
list.innerHTML='';
tasks.forEach(function(t,i){
var li=document.createElement('li');if(t.done)li.className='done';
var s=document.createElement('span');s.textContent=t.text;
var box=document.createElement('span');
var d=document.createElement('button');d.type='button';d.textContent=t.done?'Undo':'Done';d.addEventListener('click',function(){t.done=!t.done;render()});
var r=document.createElement('button');r.type='button';r.textContent='Remove';r.style.marginLeft='.4rem';r.addEventListener('click',function(){tasks.splice(i,1);render()});
box.appendChild(d);box.appendChild(r);li.appendChild(s);li.appendChild(box);list.appendChild(li)});
var left=tasks.filter(function(t){return !t.done}).length;
document.getElementById('count').textContent=tasks.length?left+' of '+tasks.length+' tasks left':'No tasks yet. Add one above.'}
document.getElementById('todoForm').addEventListener('submit',function(e){e.preventDefault();var v=input.value.trim();if(v==='')return;tasks.push({text:v,done:false});input.value='';render()});
render();
})();
