document.addEventListener('DOMContentLoaded',()=>{
 const id=Number(new URLSearchParams(location.search).get('id'))||1,
       m=loc(mentors.find(x=>x.id===id)||mentors[0]),
       deep=Math.round(m.price*1.6),quick=Math.round(m.price*.6),cr=t('cr');
 document.title=m.name+' — Mentora';
 document.getElementById('mentorProfile').innerHTML=`<div class="profile"><section class="profile-main"><div class="profile-head"><div class="avatar">${m.initials}</div><div><h1>${m.name}</h1><div class="mentor-role">${m.role}</div><div class="verified">${t('✓ Verified experience')} · ${m.sessions} ${t('sessions')}</div></div></div><div class="rating">★ ${m.rating} · ${m.reviews} ${t('reviews')}</div><p class="profile-bio">${m.bio}</p><h2>${t('Experience')}</h2><div class="experience">${m.experience.map(e=>'<div class="exp"><b>'+e.split(' — ')[0]+'</b><span>'+((e.split(' — ')[1])||'')+'</span></div>').join('')}</div><h2 style="margin-top:30px">${t('What I can help with')}</h2><div class="tags">${m.tags.map(x=>'<span class="tag">'+x+'</span>').join('')}</div><h2 style="margin-top:30px">${t('Reviews')}</h2><div class="panel" style="background:var(--surface)"><b>${t('“Practical, direct and incredibly useful.”')}</b><p class="mentor-role">${t('— Recent mentee')} · ${m.rating} ★</p></div></section><aside class="booking"><h2>${t('Book a session')}</h2><p class="mentor-role">${t('Choose how you want to connect.')}</p><div class="session-option" onclick="book(${quick})"><strong>${t('Quick chat')} <span>${quick} ${cr}</span></strong><small>${t('15 minutes · Text')}</small></div><div class="session-option" onclick="book(${m.price})"><strong>${t('Strategy call')} <span>${m.price} ${cr}</span></strong><small>${t('30 minutes · Video call')}</small></div><div class="session-option" onclick="book(${deep})"><strong>${t('Deep dive')} <span>${deep} ${cr}</span></strong><small>${t('60 minutes · Video call')}</small></div><p class="mentor-role" style="margin-top:18px">${t('Credits are held until the session is completed.')}</p></aside></div>`
});
function book(cost){
 let c=Number(localStorage.getItem('credits')||100);
 if(c<cost){toast(t('Not enough credits. Visit the Credits page.'));return}
 localStorage.setItem('credits',c-cost);
 toast(t('Session request sent! Demo booking confirmed.'));
 setTimeout(()=>location.href='dashboard.html',900)
}
