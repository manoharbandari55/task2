
document.querySelectorAll('.main-nav a').forEach(link=>{
  link.addEventListener('click', e=>{
    e.preventDefault();
    const target = link.dataset.target;
    document.querySelectorAll('.main-nav a').forEach(a=>a.classList.remove('active'));
    link.classList.add('active');
    document.getElementById(target).scrollIntoView({behavior:'smooth'});
  });
});

(function(){
  const form = document.getElementById('contactForm');
  const nameEl = document.getElementById('name');
  const emailEl = document.getElementById('email');
  const messageEl = document.getElementById('message');

  function showError(el, msg){
    document.getElementById(el.id + 'Error').textContent = msg;
  }
  function validateEmail(email){
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
  form.addEventListener('submit', e=>{
    e.preventDefault();
    let ok = true;

    if(!nameEl.value.trim()){ showError(nameEl,'Enter your name'); ok=false } else showError(nameEl,'');
    if(!emailEl.value.trim()){ showError(emailEl,'Enter your email'); ok=false }
    else if(!validateEmail(emailEl.value.trim())){ showError(emailEl,'Invalid email'); ok=false }
    else showError(emailEl,'');

    if(!messageEl.value.trim()){ showError(messageEl,'Enter a message'); ok=false } else showError(messageEl,'');

    if(!ok){
      document.getElementById('formStatus').textContent="Fix errors above.";
      return;
    }
    document.getElementById('formStatus').textContent="Message sent! (simulated)";
    form.reset();
  });
})();

(function(){
  const input = document.getElementById('newTodo');
  const form = document.getElementById('todoForm');
  const list = document.getElementById('list');
  const clearDone = document.getElementById('clearDone');
  const clearAll = document.getElementById('clearAll');

  let todos = JSON.parse(localStorage.getItem('todos_demo')||'[]');

  function save(){ localStorage.setItem('todos_demo', JSON.stringify(todos)); }

  function render(){
    list.innerHTML="";
    if(todos.length===0){
      list.innerHTML="<li style='opacity:.6;padding:10px'>No tasks.</li>";
      return;
    }
    todos.forEach((t,i)=>{
      const li=document.createElement('li');
      li.className = t.done?"completed":"";
      const left=document.createElement('div');
      left.style.display="flex";
      left.style.gap="10px";
      const chk=document.createElement('input');
      chk.type="checkbox"; chk.checked=t.done;
      chk.addEventListener('change',()=>{todos[i].done=chk.checked; save(); render();});
      const label=document.createElement('span'); label.className="label"; label.textContent=t.text;
      left.appendChild(chk); left.appendChild(label);

      const del=document.createElement('button');
      del.textContent="✕"; del.style.border="0"; del.style.background="transparent";
      del.addEventListener('click',()=>{todos.splice(i,1); save(); render();});

      li.appendChild(left);
      li.appendChild(del);
      list.appendChild(li);
    });
  }

  form.addEventListener('submit', e=>{
    e.preventDefault();
    const v=input.value.trim();
    if(!v) return;
    todos.unshift({text:v,done:false});
    save(); render();
    input.value="";
  });

  clearDone.addEventListener('click', ()=>{todos=todos.filter(t=>!t.done); save(); render();});
  clearAll.addEventListener('click', ()=>{todos=[]; save(); render();});

  render();
})();
