const g=()=>JSON.parse(localStorage.getItem('sb_users')||'[]'),s=x=>localStorage.setItem('sb_users',JSON.stringify(g().concat(x)));
const se=x=>localStorage.setItem('sb_session',JSON.stringify(x)),ge=()=>JSON.parse(localStorage.getItem('sb_session')||'null'),cl=()=>localStorage.removeItem('sb_session');
const sv=()=>JSON.parse(localStorage.getItem('sb_saved')||'[]'),ssv=x=>localStorage.setItem('sb_saved',JSON.stringify(x));
let code=0;

function toggleDropdown(){document.getElementById('profMenu').classList.toggle('show');}
function showAuth(p){document.getElementById('signinPage').classList.toggle('hidden',p!=='signin');document.getElementById('signupPage').classList.toggle('hidden',p!=='signup');}
function sendCode(){let m=document.getElementById('suMob').value.trim();if(!m||!/^\+?\d{10,13}$/.test(m))return alert('Enter valid mobile');code=Math.floor(1000+Math.random()*9000);alert('✅ Demo verification code: '+code);document.getElementById('suCode').classList.remove('hidden');document.getElementById('regBtn').classList.remove('hidden');}
function signUp(){let f=document.getElementById('suFirst').value.trim(),l=document.getElementById('suLast').value.trim(),m=document.getElementById('suMob').value.trim(),p=document.getElementById('suPass').value.trim(),c=document.getElementById('suCode').value;if(!f||!l||!m||!p||c!=code)return alert('Wrong or missing code');if(g().some(x=>x.m===m))return alert('Number already registered');let u={f,l,m,p,av:`https://i.pravatar.cc/150?img=${Math.floor(Math.random()*70)}`,bio:'',loc:'Manila, PH',verified:false};s(u);se(u);load(u);}
function signIn(){let m=document.getElementById('siMob').value.trim(),p=document.getElementById('siPass').value.trim(),x=g().find(o=>o.m===m&&o.p===p);if(!x)return alert('Incorrect number or password');se(x);load(x);}
function signOut(){cl();location.reload();}
function load(u){document.getElementById('authArea').classList.add('hidden');document.getElementById('mainApp').classList.remove('hidden');document.getElementById('navAvatar').src=u.av;document.getElementById('sideAvatar').src=u.av;document.getElementById('posterAvatar').src=u.av;document.getElementById('profileAvatar').src=u.av;document.getElementById('sideName').textContent=u.f+' '+u.l;document.getElementById('profileName').textContent=u.f+' '+u.l;document.getElementById('locText')&&(document.getElementById('locText').value=u.loc);document.getElementById('bioText')&&(document.getElementById('bioText').value=u.bio||'');updateVerifyUI();}
function saveBio(){let u=ge();u.bio=document.getElementById('bioText').value;u.loc=document.getElementById('locText').value;se(u);alert('Bio saved!');}
function changeAvatar(e){let r=new FileReader();r.onload=ev=>{let u=ge();u.av=ev.target.result;se(u);document.getElementById('navAvatar').src=u.av;document.getElementById('sideAvatar').src=u.av;document.getElementById('posterAvatar').src=u.av;document.getElementById('profileAvatar').src=u.av;};r.readAsDataURL(e.target.files[0]);}
function showPage(id){document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));document.getElementById(id).classList.add('active');document.querySelectorAll('.nav-link').forEach(l=>l.classList.remove('active-link'));document.querySelector(`[data-page="${id}"]`)?.classList.add('active-link');}

document.querySelectorAll('.nav-link').forEach(l=>l.onclick=e=>{e.preventDefault();showPage(l.dataset.page);});
document.querySelectorAll('.likeBtn').forEach(b=>b.onclick=()=>{let i=b.querySelector('i');i.classList.toggle('fa-thumbs-o-up');i.classList.toggle('fa-thumbs-up');b.classList.toggle('text-fbblue');});
document.querySelectorAll('.saveBtn').forEach(b=>b.onclick=()=>{let txt=b.closest('.bg-white').querySelector('p').textContent,arr=sv();arr.push(txt);ssv(arr);renderSaved();b.innerHTML='<i class="fa fa-bookmark"></i> Saved';b.classList.add('text-fbblue');});

function renderSaved(){let el=document.getElementById('savedList'),arr=sv();el.innerHTML=arr.length?arr.map(t=>`<div class="bg-fblight p-3 rounded-lg">${t}</div>`).join(''):'Nothing saved yet.';}

document.getElementById('postInput').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.value.trim()){let u=ge(),d=document.createElement('div');d.className='bg-white rounded-xl shadow overflow-hidden mt-4';d.innerHTML=`<div class="p-4 flex justify-between items-start"><div class="flex gap-3"><img src="${u.av}" class="w-10 h-10 rounded-full"><div><h4 class="font-semibold">${u.f} ${u.l}</h4><p class="text-xs text-fbgray">Just now · <i class="fa fa-globe"></i></p></div></div><button class="text-fbgray"><i class="fa fa-ellipsis-h"></i></button></div><p class="px-4 pb-2">${e.target.value}</p><div class="px-4 py-2 flex justify-between text-sm text-fbgray border-b"><span>0 Likes</span><span>0 Comments · 0 Shares</span></div><div class="px-2 py-1 flex justify-around"><button class="likeBtn flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-100 text-fbgray"><i class="fa fa-thumbs-o-up"></i> Like</button><button class="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-100 text-fbgray"><i class="fa fa-comment-o"></i> Comment</button><button class="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-100 text-fbgray"><i class="fa fa-share"></i> Share</button><button class="saveBtn flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-100 text-fbgray"><i class="fa fa-bookmark-o"></i> Save</button></div>`;document.getElementById('postsContainer').prepend(d);d.querySelector('.likeBtn').onclick=function(){let i=this.querySelector('i');i.classList.toggle('fa-thumbs-o-up');i.classList.toggle('fa-thumbs-up');this.classList.toggle('text-fbblue');};d.querySelector('.saveBtn').onclick=function(){let txt=this.closest('.bg-white').querySelector('p').textContent,arr=sv();arr.push(txt);ssv(arr);renderSaved();this.innerHTML='<i class="fa fa-bookmark"></i> Saved';this.classList.add('text-fbblue');};e.target.value='';}});

function sendMessage(){let i=document.getElementById('msgInput'),b=document.getElementById('chatBox');if(i.value.trim()){let d=document.createElement('div');d.className='flex justify-end';d.innerHTML=`<div class="bg-fbblue text-white px-3 py-2 rounded-lg max-w-xs">${i.value}</div>`;b.appendChild(d);i.value='';b.scrollTop=b.scrollHeight;}}
document.getElementById('msgInput').addEventListener('keydown',e=>e.key==='Enter'&&sendMessage());

// ✅ Verification Subscription
function subscribeVerify() {
  let plan = document.querySelector('input[name="verifyPlan"]:checked').value;
  let user = ge();
  if (!user) return alert('Please log in first');
  user.verified = true;
  user.verifyPlan = plan;
  user.verifyDate = new Date().toISOString();
  se(user);
  updateVerifyUI();
  alert('✅ Subscription successful — You are now Verified!');
}

function updateVerifyUI() {
  let user = ge();
  let statusEl = document.getElementById('verifyStatus');
  let subsBtn = document.getElementById('subsBtn');
  if (!user || !statusEl) return;

  if (user.verified) {
    statusEl.classList.remove('hidden');
    statusEl.innerHTML = `<span class="text-fbblue font-semibold"><i class="fa fa-check-circle"></i> Verified Member</span> • Plan: ${user.verifyPlan}`;
    subsBtn.innerText = '✓ Subscribed';
    subsBtn.disabled = true;
    subsBtn.classList.add('bg-gray-400','cursor-not-allowed');
    subsBtn.classList.remove('hover:bg-blue-700');
    let profName = document.getElementById('profileName');
    if(profName && !profName.querySelector('.verify-badge')){
      let b = document.createElement('i');
      b.className = 'fa fa-check-circle text-fbblue ml-1 verify-badge';
      profName.appendChild(b);
    }
  }
}

let cur = ge();
if(cur){
  load(cur);
}
