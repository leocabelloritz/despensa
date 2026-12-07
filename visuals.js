const visualKey=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const foodImages={choclo:'choclo',arvejas:'arvejas',brocoli:'brocoli',champinones:'champinones',zanahorias:'zanahorias',pimenton:'pimenton',papas:'papas'};
const storeSites={rofil:'rofil.cl',sanchez:'sanchezysanchez.cl','sanchez y sanchez':'sanchezysanchez.cl',pedregal:'alimentosdelpedregal.com','central de carnes':'centraldecarnes.cl'};
function productLabel(name){const k=foodImages[visualKey(name)];return '<span class="product-label">'+(k?'<img class="product-thumb" src="assets/'+k+'.svg" alt="" loading="lazy" onerror="this.remove()">':'')+'<span>'+esc(name)+'</span></span>'}
function storeLabel(name){const d=storeSites[visualKey(name)];return '<span class="store-label">'+(d?'<img class="store-logo" src="https://www.google.com/s2/favicons?domain='+d+'&amp;sz=64" alt="" loading="lazy" onerror="this.remove()">':'')+'<span>'+esc(name)+'</span></span>'}
