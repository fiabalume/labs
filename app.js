(function () {
  'use strict';
  function matches(category, search, active, term) {
    const terms=String(term||'').trim().toLowerCase().split(/\s+/).filter(Boolean);
    return (active==='all'||category===active)&&terms.every(t=>search.includes(t));
  }
  function setup(doc) {
    const cards=[...doc.querySelectorAll('.project')],buttons=[...doc.querySelectorAll('[data-filter]')];
    const input=doc.getElementById('project-search'),count=doc.getElementById('project-count'),empty=doc.getElementById('empty-state');
    if(!input||!count||!empty)return;
    let active='all';
    const render=()=>{let shown=0;for(const c of cards){const visible=matches(c.dataset.category,c.dataset.search,active,input.value);c.hidden=!visible;if(visible) shown++;}count.textContent=shown+' of '+cards.length+' projects';empty.hidden=shown!==0;};
    for(const b of buttons)b.addEventListener('click',()=>{active=b.dataset.filter;for(const target of buttons) target.setAttribute('aria-pressed',String(target===b));render();});
    input.addEventListener('input',render);
  }
  if(typeof module==='object'&&module.exports)module.exports={matches,setup};
  if(typeof document!=='undefined')setup(document);
}());
