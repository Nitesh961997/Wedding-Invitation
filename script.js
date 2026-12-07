// The wedding muhurta is 4 January 2027 at 11:35 AM India Standard Time.
const weddingDate = new Date('2027-01-04T11:35:00+05:30');
function updateCountdown(){
  const distance = weddingDate.getTime() - Date.now();
  const ids = ['days','hours','minutes','seconds'];
  if(distance <= 0){ ids.forEach(id=>{const el=document.getElementById(id);if(el)el.textContent='00';}); return; }
  const values={days:Math.floor(distance/86400000),hours:Math.floor(distance%86400000/3600000),minutes:Math.floor(distance%3600000/60000),seconds:Math.floor(distance%60000/1000)};
  Object.entries(values).forEach(([id,value])=>{const el=document.getElementById(id);if(el)el.textContent=id==='days'?String(value):String(value).padStart(2,'0');});
}
updateCountdown(); window.setInterval(updateCountdown,1000);
const menuButton=document.querySelector('.menu-button'); const nav=document.querySelector('.site-nav');
if(menuButton&&nav){menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Close menu':'Open menu');menuButton.textContent=open?'×':'☰';});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Open menu');menuButton.textContent='☰';}));}
const shareButton=document.getElementById('share-button');
if(shareButton){shareButton.addEventListener('click',()=>{const url=window.location.href;const message=`With the blessings of our families, we warmly invite you to the wedding of Nitesh & Mrunal on Monday, 4 January 2027 at 11:35 AM. Venue: Le Vivanta Banquets, Jupyter Hall, 6th Floor, Virar East. The wedding ceremony will be followed by lunch and reception. Please view our invitation: ${url}`;window.open(`https://wa.me/?text=${encodeURIComponent(message)}`,'_blank','noopener,noreferrer');});}
