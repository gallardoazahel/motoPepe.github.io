// Configura aquí el WhatsApp de la tienda (código de país + número, sin + ni espacios).
const WHATSAPP_NUMBER='5210000000000';
const cart=[];
const money=n=>new Intl.NumberFormat('es-MX',{style:'currency',currency:'MXN',maximumFractionDigits:0}).format(n);
const drawer=document.getElementById('drawer'),shade=document.getElementById('shade'),modal=document.getElementById('modal');
document.getElementById('year').textContent=new Date().getFullYear();
document.getElementById('menu').onclick=()=>document.getElementById('nav').classList.toggle('open');
document.querySelectorAll('#nav a').forEach(a=>a.onclick=()=>document.getElementById('nav').classList.remove('open'));
let filter='todos';
function apply(){const q=document.getElementById('search').value.toLowerCase().trim();document.querySelectorAll('.product').forEach(p=>p.hidden=!((filter==='todos'||p.dataset.category===filter)&&p.dataset.name.toLowerCase().includes(q)))}
document.querySelectorAll('#filters button').forEach(b=>b.onclick=()=>{document.querySelectorAll('#filters button').forEach(x=>x.classList.remove('active'));b.classList.add('active');filter=b.dataset.filter;apply()});
document.getElementById('search').oninput=apply;
function openCart(){drawer.classList.add('show');shade.classList.add('show')}
function closeCart(){drawer.classList.remove('show');shade.classList.remove('show')}
document.getElementById('cartopen').onclick=openCart;document.getElementById('closecart').onclick=closeCart;shade.onclick=closeCart;
document.querySelectorAll('.product').forEach(p=>p.querySelector('.buy').onclick=()=>{const old=cart.find(x=>x.name===p.dataset.name);if(old)old.qty++;else cart.push({name:p.dataset.name,price:+p.dataset.price,img:p.dataset.img,qty:1});render();openCart()});
function render(){const n=cart.reduce((s,x)=>s+x.qty,0),t=cart.reduce((s,x)=>s+x.price*x.qty,0);document.getElementById('count').textContent=n;document.getElementById('total').textContent=money(t)+' MXN';const box=document.getElementById('items');if(!cart.length){box.innerHTML='<p class="empty">Todavía no agregas motocicletas.</p>';return}box.innerHTML=cart.map((x,i)=>`<div class="cartline"><img src="${x.img}" alt=""><div><h4>${x.name}</h4><small>${x.qty} × ${money(x.price)}</small></div><button class="remove" data-i="${i}">×</button></div>`).join('');box.querySelectorAll('.remove').forEach(b=>b.onclick=()=>{cart.splice(+b.dataset.i,1);render()})}
render();
document.getElementById('checkout').onclick=()=>{if(!cart.length){alert('Agrega una moto antes de continuar.');return}const total=cart.reduce((s,x)=>s+x.price*x.qty,0);document.getElementById('chosenimg').src=cart[0].img;document.getElementById('chosenname').textContent=cart.length===1?cart[0].name:`${cart.length} motocicletas seleccionadas`;document.getElementById('chosenprice').textContent=money(total)+' MXN';document.getElementById('order').textContent='PEDIDO: '+cart.map(x=>`${x.qty} × ${x.name} (${money(x.price*x.qty)})`).join(' · ');document.getElementById('buyer').value='';document.getElementById('error').textContent='';modal.classList.add('show');closeCart()};
function closeModal(){modal.classList.remove('show')}
document.getElementById('x').onclick=closeModal;document.getElementById('continue').onclick=closeModal;modal.onclick=e=>{if(e.target===modal)closeModal()};
document.getElementById('send').onclick=()=>{const name=document.getElementById('buyer').value.trim(),err=document.getElementById('error');if(!name){err.textContent='Escribe tu nombre para continuar.';err.className='error';return}if(WHATSAPP_NUMBER==='5210000000000'){err.textContent='Cambia WHATSAPP_NUMBER en script.js por el número real de la tienda.';err.className='error';return}const rows=cart.map(x=>`${x.qty} x ${x.name} — ${money(x.price*x.qty)}`).join('\n'),total=cart.reduce((s,x)=>s+x.price*x.qty,0);const msg=`Hola, soy ${name}. Quiero continuar con esta solicitud:\n${rows}\nTotal de referencia: ${money(total)} MXN. ¿Me confirman disponibilidad, pago y entrega?`;window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,'_blank','noopener,noreferrer')};
document.getElementById('contactwa').onclick=e=>{e.preventDefault();if(WHATSAPP_NUMBER==='5210000000000'){alert('Configura el número real de WhatsApp en script.js.');return}window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hola, quiero información de MOTOPEPE.')}`,'_blank')};
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeCart();closeModal()}});
