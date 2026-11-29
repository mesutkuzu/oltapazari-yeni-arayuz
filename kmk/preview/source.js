const code=document.querySelector('#source'),status=document.querySelector('#status');
async function show(file){const response=await fetch('/kmk/theme/'+file);if(!response.ok)throw Error('Kaynak okunamadı');code.textContent=await response.text();status.textContent=file+' · '+code.textContent.length+' karakter';}
document.querySelectorAll('[data-file]').forEach(button=>button.addEventListener('click',()=>show(button.dataset.file).catch(error=>status.textContent=error.message)));
show('oltapazari.css');
