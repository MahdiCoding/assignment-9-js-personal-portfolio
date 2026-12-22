// ===== 1) Active link مع الـ Scroll =====
var links = document.querySelectorAll('.nav-links a');

function updateActiveLink() {
  var current = links[0];

  for (var i = 0; i < links.length; i++) {
    var section = document.querySelector(links[i].getAttribute('href'));
    if (section.getBoundingClientRect().top <= 150) {
      current = links[i];
    }
    links[i].classList.remove('active');
  }

  current.classList.add('active');
}

// ===== 2) Dark / Light =====
var themeBtn = document.getElementById('theme-toggle-button');

themeBtn.addEventListener('click', function () {
  document.documentElement.classList.toggle('dark');

  var isDark = document.documentElement.classList.contains('dark');

  localStorage.setItem('dark', isDark);
  themeBtn.setAttribute('aria-pressed', isDark);
});

var savedTheme = localStorage.getItem('dark');

if (savedTheme === 'true') {
  document.documentElement.classList.add('dark');
} else if (savedTheme === 'false') {
  document.documentElement.classList.remove('dark');
}

themeBtn.setAttribute(
  'aria-pressed',
  document.documentElement.classList.contains('dark')
);

// ===== 3) Portfolio Tabs =====
var filters = document.querySelectorAll('.portfolio-filter');
var projects = document.querySelectorAll('.portfolio-item');

var activeStyle = 'portfolio-filter px-8 py-3 rounded-xl font-bold bg-linear-to-r from-primary to-secondary text-white';
var normalStyle = 'portfolio-filter px-8 py-3 rounded-xl font-bold bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-300 dark:border-slate-700';

function filterProjects(button) {
  for (var i = 0; i < filters.length; i++) {
    filters[i].className = normalStyle;
    filters[i].setAttribute('aria-pressed', 'false');
  }

  button.className = activeStyle;
  button.setAttribute('aria-pressed', 'true');

  var filter = button.getAttribute('data-filter');

  for (var i = 0; i < projects.length; i++) {
    if (filter === 'all' || projects[i].getAttribute('data-category') === filter) {
      projects[i].style.display = 'block';
    } else {
      projects[i].style.display = 'none';
    }
  }
}

for (var i = 0; i < filters.length; i++) {
  filters[i].addEventListener('click', function () {
    filterProjects(this);
  });
}

// ===== 4) Carousel =====

var carousel = document.getElementById('testimonials-carousel');
var card = document.querySelector('.testimonial-card');
var dots = document.querySelectorAll('.carousel-indicator');
var nextBtn = document.getElementById('next-testimonial');
var prevBtn = document.getElementById('prev-testimonial');

var index = 0;

function getCarouselInfo() {
  var viewport = carousel.parentElement;
  var cardWidth = card.getBoundingClientRect().width;
  var styles = window.getComputedStyle(carousel);
  var gap = parseFloat(styles.columnGap) || 0;

  var step = cardWidth + gap;
  var maxMove = carousel.scrollWidth - viewport.clientWidth;
  var maxIndex = Math.max(0, Math.ceil(maxMove / step));

  return {
    step: step,
    maxIndex: maxIndex,
    direction: styles.direction
  };
}

function showSlide(newIndex) {
  var info = getCarouselInfo();

  index = Math.max(0, Math.min(newIndex, info.maxIndex));

  var move = Math.min(index * info.step, carousel.scrollWidth - carousel.parentElement.clientWidth);

  if (info.direction === 'rtl') {
    carousel.style.transform = 'translateX(' + move + 'px)';
  } else {
    carousel.style.transform = 'translateX(-' + move + 'px)';
  }

  for (var i = 0; i < dots.length; i++) {
    dots[i].classList.remove('bg-accent', 'dark:bg-slate-600');
    dots[i].classList.add('bg-slate-400');

    if (i === index) {
      dots[i].classList.remove('bg-slate-400');
      dots[i].classList.add('bg-accent');
    }

    dots[i].style.display = i <= info.maxIndex ? 'block' : 'none';
  }
}

nextBtn.addEventListener('click', function () {
  var info = getCarouselInfo();

  if (index >= info.maxIndex) {
    showSlide(0);
  } else {
    showSlide(index + 1);
  }
});

prevBtn.addEventListener('click', function () {
  var info = getCarouselInfo();

  if (index <= 0) {
    showSlide(info.maxIndex);
  } else {
    showSlide(index - 1);
  }
});

for (var i = 0; i < dots.length; i++) {
  dots[i].addEventListener('click', function () {
    showSlide(Number(this.getAttribute('data-index')));
  });
}

window.addEventListener('resize', function () {
  showSlide(index);
});

showSlide(0);


// ===== 5) Settings Sidebar =====
var sidebar = document.getElementById('settings-sidebar');
var settingsBtn = document.getElementById('settings-toggle');
var closeSettings = document.getElementById('close-settings');

settingsBtn.addEventListener('click', function () {
  sidebar.classList.toggle('translate-x-full');

  var isOpen = !sidebar.classList.contains('translate-x-full');

  settingsBtn.setAttribute('aria-expanded', isOpen);
  sidebar.setAttribute('aria-hidden', !isOpen);
});

closeSettings.addEventListener('click', function () {
  sidebar.classList.add('translate-x-full');

  settingsBtn.setAttribute('aria-expanded', 'false');
  sidebar.setAttribute('aria-hidden', 'true');
});
// الخطوط
var fontButtons = document.querySelectorAll('.font-option');

for (var i = 0; i < fontButtons.length; i++) {
  fontButtons[i].addEventListener('click', function () {
    document.body.classList.remove('font-alexandria', 'font-tajawal', 'font-cairo');
    document.body.classList.add('font-' + this.getAttribute('data-font'));
    localStorage.setItem('font', this.getAttribute('data-font'));
  });
}

// الألوان
var colors = ['#6366f1', '#ec4899', '#10b981', '#f97316'];
var colorsGrid = document.getElementById('theme-colors-grid');

function addColorButton(color) {
  var button = document.createElement('button');

  button.className = 'w-12 h-12 rounded-full';
  button.style.backgroundColor = color;

  button.addEventListener('click', function () {
    document.documentElement.style.setProperty('--color-primary', color);
    localStorage.setItem('color', color);
  });

  colorsGrid.appendChild(button);
}

for (var i = 0; i < colors.length; i++) {
  addColorButton(colors[i]);
}

// إعادة الضبط
document.getElementById('reset-settings').addEventListener('click', function () {
  localStorage.removeItem('dark');
  localStorage.removeItem('font');
  localStorage.removeItem('color');

  location.reload();
});

// ===== 6) Scroll To Top =====
var topBtn = document.getElementById('scroll-to-top');
topBtn.addEventListener('click', function () {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

function updateTopButton() {
  if (window.scrollY > 300) {
    topBtn.classList.remove('opacity-0', 'invisible');
  } else {
    topBtn.classList.add('opacity-0', 'invisible');
  }
}

window.addEventListener('scroll', function () {
  updateActiveLink();
  updateTopButton();
});

updateActiveLink();
updateTopButton();
var savedFont = localStorage.getItem('font');

if (savedFont) {
  document.body.classList.remove(
    'font-alexandria',
    'font-tajawal',
    'font-cairo'
  );

  document.body.classList.add('font-' + savedFont);
}

var savedColor = localStorage.getItem('color');
if (savedColor) {
  document.documentElement.style.setProperty('--color-primary', savedColor);
}
