const menu = document.querySelector('details');
const modal = document.querySelector('dialog');
const article = modal.querySelector('article');

document.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!menu.contains(event.target) || button) menu.open = false;
  if (event.target === modal) modal.close();
  if (!button) return;
  if (button.dataset.open) {
    article.replaceChildren(document.getElementById(button.dataset.open).content.cloneNode(true));
  } else if (button.matches('.paper')) {
    article.replaceChildren(button.querySelector(':scope > :not([hidden])').cloneNode(true));
  } else return;
  modal.showModal();
  modal.scrollTop = 0;
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') menu.open = false;
});

const reports = [
  ['MRI-DEMO-001','Natural Blue Sapphire','safir biru','Corundum','Blue','1.85 ct','8.15 × 6.44 × 3.47 mm','9 Mohs','Sri Lanka (Ceylon)','Heated','sapphire','Oval with brilliant-style facets','22 May 2025'],
  ['MRI-DEMO-002','Natural Emerald','zamrud hijau','Beryl','Green','0.53 ct','5.16 × 5.08 × 2.86 mm','7.5–8 Mohs','Zambia','CEO - Minor','emerald','Emerald cut (rectangular step cut with clipped corners)','22 May 2025'],
  ['MRI261025-165425','Natural Tanzanite','Zoisite','Zoisite','Violetish - Blue','6.76 ct','10.03 × 7.96 × 5.54 mm','6.5–7 Mohs','Tanzania','Heated','tanzanite','Rectangle Octagon Step cut',null]
];
const form = document.querySelector('#search');
if (form) {
  const input = form.querySelector('input');
  const result = document.querySelector('#result');
  const normalize = value => value.toLowerCase().replace(/[\s-]/g,'');
  function search(exact = false) {
    const q = normalize(input.value);
    if (!exact && location.search) {
      try { history.replaceState(null,'',location.pathname); } catch {}
    }
    const matches = reports.filter(([id,name,alias]) => q && (normalize(id)===q || !exact && [name,alias].some(value=>normalize(value).includes(q))));
    result.textContent = matches.length ? '' : q ? 'No report found. Check the report number or try another gemstone name.' : 'Enter a report number or gemstone name.';
    for(const [id,name,alias,species,color,weight,size,hardness,origin,comment,photo,cut,date] of matches) {
      const sample = id.startsWith('MRI-DEMO-');
      const fields = {'Report number':id,...(date ? {'Report date':date} : {}),...(species ? {Species:species} : {}),Color:color,'Shape and cut':cut,Weight:weight,Dimensions:size,Hardness:hardness,Origin:origin,Comments:comment};
      result.insertAdjacentHTML('beforeend','<section>'+(sample ? '<p class="label">Sample report · Demo</p>' : '')+'<h2>'+name+'</h2><div class="report-body"><figure><img src="assets/'+photo+'.png" alt="'+name+' — '+cut+'"></figure><dl>'+Object.entries(fields).map(([key,value])=>'<dt>'+key+'</dt><dd>'+value+'</dd>').join('')+'</dl></div></section>');

    }
  }
  form.addEventListener('submit',event=>{event.preventDefault();search()});
  input.addEventListener('input',()=>result.replaceChildren());
  document.querySelectorAll('.examples button').forEach(button=>button.onclick=()=>{input.value=button.textContent;search()});
  const requested = new URLSearchParams(location.search).get('report');
  if (requested) {
    input.value = requested;
    search(true);
    requestAnimationFrame(()=>result.scrollIntoView({block:'start',behavior:'instant'}));
  }
}





