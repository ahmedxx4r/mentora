function render(){
 const q=(document.getElementById('mentorSearch').value||'').toLowerCase(),cat=document.getElementById('categoryFilter').value,sort=document.getElementById('sortFilter').value;
 const text=m=>`${m.name} ${m.role} ${m.bio} ${m.tags.join(' ')}`;
 let list=mentors.filter(m=>(cat==='All'||m.category===cat)&&(!q||`${text(m)} ${text(loc(m))}`.toLowerCase().includes(q)));
 if(sort==='rating')list.sort((a,b)=>b.rating-a.rating);
 if(sort==='priceLow')list.sort((a,b)=>a.price-b.price);
 if(sort==='priceHigh')list.sort((a,b)=>b.price-a.price);
 document.getElementById('mentorGrid').innerHTML=list.length?list.map(mentorCard).join(''):`<div class="panel"><h2>${t('No mentors found')}</h2><p>${t('Try another search or category.')}</p></div>`
}
document.addEventListener('DOMContentLoaded',()=>{
 const p=new URLSearchParams(location.search);
 if(p.get('q'))document.getElementById('mentorSearch').value=p.get('q');
 if(p.get('cat'))document.getElementById('categoryFilter').value=p.get('cat');
 ['mentorSearch','categoryFilter','sortFilter'].forEach(id=>document.getElementById(id).addEventListener('input',render));
 render()
});
