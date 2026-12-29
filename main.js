const navLinks = document.querySelectorAll('.ul-list li a');
const sections = document.querySelectorAll('section');
function removeActive() {
  navLinks.forEach(link => link.parentElement.classList.remove('active'));
}

navLinks.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const targetId = link.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetId);

    if (!targetSection) return;

    window.scrollTo({
      top: targetSection.offsetTop - 80, 
      behavior: 'smooth'
    });

    removeActive();
    link.parentElement.classList.add('active');
  });
});

const revealElements = document.querySelectorAll('.about-container, .projects-container, .services-container, .contact-content');
revealElements.forEach(el => el.classList.add('reveal'));

function handleReveal() {
  const windowHeight = window.innerHeight;
  const revealPoint = 100;

  revealElements.forEach(el => {
    const elementTop = el.getBoundingClientRect().top;
    if (elementTop < windowHeight - revealPoint) {
      el.classList.add('active-reveal');
    }
  });
}

// Run immediately on script execution, DOM ready, and window load
handleReveal();
window.addEventListener('DOMContentLoaded', handleReveal);
window.addEventListener('load', handleReveal);

const backToTop = document.createElement('div');
backToTop.innerHTML = '<i class="fa-solid fa-chevron-up"></i>';
backToTop.id = "back-to-top";
document.body.appendChild(backToTop);

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

backToTop.addEventListener('mouseover', () => backToTop.style.transform = 'scale(1.2)');
backToTop.addEventListener('mouseout', () => backToTop.style.transform = 'scale(1)');

window.addEventListener('scroll', () => {
  let scrollPos = window.scrollY + 100;

  sections.forEach(section => {
    if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
      removeActive();
      const activeLink = document.querySelector(`.ul-list li a[href="#${section.id}"]`);
      if (activeLink) activeLink.parentElement.classList.add('active');
    }
  });

  backToTop.classList.toggle('is-visible', window.scrollY > 500);
  handleReveal();
});

// Unload YouTube players when leaving the video gallery.
function stopClips() {
  document.querySelectorAll(".work-group:not([hidden]) iframe.clip").forEach(frame => {
    frame.replaceWith(frame.cloneNode(false));
  });
}

const workFilters = document.querySelectorAll('[data-work]');
const groups = document.querySelectorAll('.work-group');
const preview = document.querySelector('.work-preview');
const previewImage = preview.querySelector('img');
const [closePreview, previousWork, nextWork] = preview.querySelectorAll('button');
let collection = [];
let workIndex = 0;

workFilters.forEach(button => button.addEventListener('click', () => {
  if (button.dataset.work !== 'video') stopClips();
  workFilters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  groups.forEach(group => group.hidden = group.dataset.category !== button.dataset.work);
}));

function showWork(index) {
  workIndex = (index + collection.length) % collection.length;
  const image = collection[workIndex];
  previewImage.src = image.dataset.full || image.src;
  previewImage.alt = image.alt;
  preview.querySelector('span').textContent = image.alt + ' / ' + collection.length;
}

groups.forEach(group => {
  group.querySelectorAll('.work-item').forEach((item, index) => {
    item.addEventListener('click', () => {
      collection = group.querySelectorAll('.work-item img');
      showWork(index);
      preview.showModal();
    });
  });
});

closePreview.onclick = () => preview.close();
previousWork.onclick = () => showWork(workIndex - 1);
nextWork.onclick = () => showWork(workIndex + 1);
preview.addEventListener('click', event => {
  if (event.target === preview) preview.close();
});
preview.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') previousWork.click();
  if (event.key === 'ArrowRight') nextWork.click();
});


const cards = document.querySelectorAll('.c1');
cards.forEach(card => {
  card.addEventListener('mouseenter', () => card.style.transform = 'translateY(-8px) scale(1.05)');
  card.addEventListener('mouseleave', () => card.style.transform = 'translateY(0) scale(1)');
});

const typingElement = document.querySelector('.info-home h3'); 
const words = ["Graphic Designer", "Video Editor", "Meta Marketer"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 100;

function type() {
    const currentWord = words[wordIndex];
    let displayedText = currentWord.substring(0, charIndex);
    
    typingElement.innerHTML = displayedText + '<span class="cursor">|</span>';

    if (!isDeleting && charIndex < currentWord.length) {
        charIndex++;
        setTimeout(type, typingSpeed);
    } else if (isDeleting && charIndex > 0) {
        charIndex--;
        setTimeout(type, typingSpeed / 2);
    } else {
        isDeleting = !isDeleting;
        if (!isDeleting) {
            wordIndex = (wordIndex + 1) % words.length;
        }
        setTimeout(type, 1000);
    }
}

document.addEventListener('DOMContentLoaded', () => {
  type();
});

// Service tabs
(() => {
  const card = document.querySelector('.service-card');
  const tabs = [...card.querySelectorAll('[role="tab"]')];
  const toggle = card.querySelector('.rotation-toggle');
  let active = 0;
  let paused = false;
  let timer;

  function schedule() {
    clearTimeout(timer);
    if (!paused) timer = setTimeout(() => select((active + 1) % tabs.length), 8000);
  }

  function select(index) {
    active = index;
    tabs.forEach((tab, i) => {
      const selected = i === index;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      document.getElementById(tab.getAttribute('aria-controls')).hidden = !selected;
    });
    schedule();
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(i));
    tab.addEventListener('keydown', event => {
      const next = { ArrowLeft: (i + tabs.length - 1) % tabs.length,
        ArrowRight: (i + 1) % tabs.length, Home: 0, End: tabs.length - 1 }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      select(next);
      tabs[next].focus();
    });
  });

  toggle.addEventListener('click', () => {
    paused = !paused;
    toggle.textContent = paused ? '\u25B6' : '\u275A\u275A';
    toggle.setAttribute('aria-label', paused ? 'Resume rotation' : 'Pause rotation');
    schedule();
  });
  schedule();
})();
const cvDialog = document.querySelector('#cv-dialog');
const cvPage = cvDialog.querySelector('.cv-page');
const cvZoom = cvDialog.querySelector('.cv-zoom');
function setCvZoom(zoomed) {
  cvPage.classList.toggle('zoomed', zoomed);
  cvZoom.setAttribute('aria-pressed', String(zoomed));
  cvZoom.setAttribute('aria-label', zoomed ? 'Zoom out' : 'Zoom in');
  cvZoom.textContent = zoomed ? '\u2212' : '+';
}
function openCv() {
  setCvZoom(false);
  cvDialog.showModal();
  cvPage.scrollTo(0, 0);
}
document.querySelectorAll('.cv-open').forEach(button => button.addEventListener('click', openCv));
cvZoom.addEventListener('click', () => setCvZoom(!cvPage.classList.contains('zoomed')));
cvDialog.querySelector('.cv-close').addEventListener('click', () => cvDialog.close());
