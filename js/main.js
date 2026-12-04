const $=s=>document.querySelector(s);
const toast=m=>{const t=$('#toast');if(!t)return;t.textContent=m;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2600)};
const yr=$('#yr');if(yr)yr.textContent=new Date().getFullYear();

/* Home page */
const burger=$('.burger'),menu=$('#menu');
if(burger){
 burger.onclick=()=>{const o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o)};
 menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>menu.classList.remove('open')));
 const links=[...menu.querySelectorAll('a')],secs=links.map(a=>document.querySelector(a.getAttribute('href')));
 addEventListener('scroll',()=>{let i=0;secs.forEach((s,n)=>{if(s&&s.getBoundingClientRect().top<140)i=n});links.forEach((a,n)=>a.classList.toggle('on',n===i))},{passive:true});
}
document.querySelectorAll('.arrow').forEach(b=>b.onclick=()=>{const t=$('#track');t.scrollBy({left:+b.dataset.d*(t.firstElementChild.offsetWidth+32)})});
const news=$('#news');if(news)news.onsubmit=e=>{e.preventDefault();e.target.reset();toast('Thanks for subscribing!')};

/* Login page (front-end demo only: connect to a real backend later) */
const lf=$('#lf');
if(lf){
 let signup=false;const msg=$('#msg');
 const say=(t,ok)=>{msg.textContent=t;msg.className='msg'+(ok?' ok':'')};
 $('#eye').onclick=()=>{const p=$('#pw');p.type=p.type==='password'?'text':'password'};
 $('#forgot').onclick=e=>{e.preventDefault();say('Password reset will be available once the backend is connected.',true)};
 const mode=s=>{signup=s;$('#nameL').hidden=!s;$('#b1').textContent=s?'Create account':'Login';$('#b2').textContent=s?'Back to Login':'Sign Up';$('#sub').textContent=s?'Create your account to start ordering soon':'Welcome back, please login to your account';say('')};
 $('#b2').onclick=()=>mode(!signup);
 lf.onsubmit=e=>{
  e.preventDefault();
  const em=$('#email').value.trim(),pw=$('#pw').value;
  if(!/^\S+@\S+\.\S+$/.test(em))return say('Enter a valid email address.');
  if(pw.length<6)return say('Password must be at least 6 characters.');
  if(signup&&!$('#name').value.trim())return say('Enter your name.');
  say(signup?'Account created (demo). Online ordering is coming soon.':'Logged in (demo). Online ordering is coming soon.',true);
 };
}
