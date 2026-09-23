document.addEventListener('DOMContentLoaded',()=>{
 const c=localStorage.getItem('credits')||100;
 document.getElementById('dashCredits').textContent=c;
 document.getElementById('navCredits').textContent=c;
 const arrow=t('→');
 document.getElementById('dashMentors').innerHTML=mentors.slice(0,3).map(raw=>{const m=loc(raw);return `<div class="session"><div class="avatar">${m.initials}</div><div><b>${m.name}</b><span>${m.role}</span></div><a class="icon-btn" href="mentor.html?id=${m.id}">${arrow}</a></div>`}).join('')
});
