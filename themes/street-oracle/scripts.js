// cut-out lettering for the name
const h=document.querySelector('.name');
if(h){const t=h.textContent.trim();h.setAttribute('aria-label',t);h.textContent='';
t.split(/\s+/).forEach(w=>{const s=document.createElement('span');s.className='word';s.setAttribute('aria-hidden','true');
[...w].forEach(c=>{const i=document.createElement('i');i.textContent=c;s.append(i)});h.append(s,' ')})}
