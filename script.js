const menuBtn=document.getElementById('menuBtn');const navLinks=document.getElementById('navLinks');menuBtn.addEventListener('click',()=>navLinks.classList.toggle('open'));document.querySelectorAll('.links a').forEach(a=>a.addEventListener('click',()=>navLinks.classList.remove('open')));document.getElementById('year').textContent=new Date().getFullYear();

// Coloca aquí el número de WhatsApp de Mayk Tecnologías, con código de país y sin + ni espacios.
const WHATSAPP='51999999999';
function abrirWhatsApp(texto){window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`,'_blank');}

document.getElementById('quoteForm').addEventListener('submit',e=>{e.preventDefault();const nombre=document.getElementById('qNombre').value.trim();const telefono=document.getElementById('qTelefono').value.trim();const servicio=document.getElementById('qServicio').value;const detalle=document.getElementById('qDetalle').value.trim();const texto=`Hola, soy ${nombre}. Quiero solicitar una cotización.\n\nServicio: ${servicio}\nTeléfono: ${telefono}\nProyecto: ${detalle}`;abrirWhatsApp(texto);});