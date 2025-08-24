// Sticky year
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile nav
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');
hamburger.addEventListener('click', () => nav.classList.toggle('open'));

// Reveal on scroll (simple intersection observer)
const revealEls = document.querySelectorAll('.card, .program, .diff-item, .about-photo, .founder-card, .slide');
const io = new IntersectionObserver(entries => {
  entries.forEach(e=>{
    if(e.isIntersecting){ e.target.style.transition='transform .5s ease, opacity .5s ease';
      e.target.style.transform='translateY(0)'; e.target.style.opacity=1; io.unobserve(e.target);
    }
  })
},{threshold:.12});
revealEls.forEach(el=>{el.style.opacity=.001;el.style.transform='translateY(18px)'; io.observe(el);});

// Testimonial slider (auto-rotate + controls)
const slides = document.getElementById('slides');
const prev = document.getElementById('prev');
const next = document.getElementById('next');
let index = 0;

function showSlide(i){
  index = (i + slides.children.length) % slides.children.length;
  slides.style.transform = `translateX(-${index * 100}%)`;
  slides.style.transition = 'transform .6s ease';
}

prev.addEventListener('click', ()=> showSlide(index - 1));
next.addEventListener('click', ()=> showSlide(index + 1));

// auto rotate
let timer = setInterval(()=> showSlide(index + 1), 4500);
['mouseenter','focusin'].forEach(evt => slides.addEventListener(evt, ()=> clearInterval(timer)));
['mouseleave','focusout'].forEach(evt => slides.addEventListener(evt, ()=> timer = setInterval(()=> showSlide(index + 1), 4500)));

// Contact form (demo only)
const form = document.getElementById('contactForm');
const msg = document.getElementById('formMsg');
form.addEventListener('submit', (e)=>{
  e.preventDefault();
  msg.textContent = '✅ Thanks! Our team will contact you within 24 hours.';
  form.reset();
  setTimeout(()=> msg.textContent='', 5000);
});


