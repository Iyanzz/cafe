/* ============================================================
   MAIN.JS — [Nama Cafe] Specialty Coffee & Brunch
   Features:
   - Navbar scroll effect & mobile menu
   - Menu catalog with category tabs
   - Cart (add, remove, qty change, clear)
   - Reservation form with WA builder & validation
   - Lightbox gallery
   - Toast notifications
   ============================================================ */

'use strict';

// ============================================================
// 1. MENU DATA
// ============================================================
const MENU = [
  // ---- COFFEE ----
  {
    id: 'c01', cat: 'coffee',
    name: 'Signature Latte',
    desc: 'Espresso double shot, susu full-cream steamed velvet, sedikit karamel vanilla — smooth & balanced.',
    price: 38000,
    tag: 'popular',
    img: 'https://sspark.genspark.ai/cfimages?u1=l06AZOlUg2vKdCsgEOsEnhY8lqAu24XteNjzDh9rpI8wRkt7B6%2FCcjUSXHZQgga3YYlo1ZB2AM124B2QEepw3cny%2FHVDahTquhBRc9%2FI2XqQqe0N1TuBuGY2M4UV8JoRVvlRvXLmv9CF9WvP094sAQ5%2B8n2tyCA%3D&u2=J%2F9RBwCn8ZC3BzSm&width=2560'
  },
  {
    id: 'c02', cat: 'coffee',
    name: 'Pour-Over Single Origin',
    desc: 'Biji single origin pilihan, diseduh pour-over dengan presisi. Bright, clean, full of character.',
    price: 45000,
    tag: 'new',
    img: 'https://sspark.genspark.ai/cfimages?u1=0UL5VzepiN5hOlXwVluxLQZiXNY2vGZKNkuvlAhlaLHcBSzeARAPWWuahrgbnp7DYVSD3klWVJ3lmC9VORtJNGEnTbiqoZS1HTrku2ar7hr2a5387Hb1Dz5O4hBRbFbRJ0gQ%2BrAys2wbbT56dJLTJr6Xw%2BWJ22apWynhc7plFf1%2BWa05oaNs%2FXbZjbOe5qdSDG1hRd8Yu1xXfFM4yR%2BpnHLrKLcabseLdOPvkcM5LOy9Ql7KyzGfSOEEOvUO0FD3hXL4j2yOdhAbxnJXj2zopxgBwjHLe7lChPCBEcw%3D&u2=BV8y4cX6rS72mgXR&width=2560'
  },
  {
    id: 'c03', cat: 'coffee',
    name: 'Cold Brew Tonic',
    desc: 'Cold brew 16-jam, dicampur tonic water segar — refreshing dengan aftertaste kopi yang nge-punch.',
    price: 42000,
    tag: 'hot',
    img: 'https://sspark.genspark.ai/cfimages?u1=GQAeq4m5nbAeinF8%2FQWr9AGNiVCxzwSIfZ8IjzUN9WicQlr08DNwAdlZ8MAZJeGsZz26Hx77uAkW2MsoCJXwAapuYb312v%2B52S%2BA5HXTPJXXGw17ezq7cp1n1XCekYnBFD9seOiWTfc%3D&u2=ypOv392jDujGFp%2Bi&width=2560'
  },
  {
    id: 'c04', cat: 'coffee',
    name: 'Cappuccino',
    desc: 'Classic cappuccino dengan ratio espresso:milk:foam yang seimbang. Creamy, aromatic, timeless.',
    price: 35000,
    tag: '',
    img: 'https://sspark.genspark.ai/cfimages?u1=frbKS%2FfDNiHkjq9ksFGA2FD8BPM8f2gQn2rvtneBWEuXp9JZD%2FP6xmwU8LMcKAlBb9XjAHK5v%2F%2FYKZd%2BTIVgppVFaUjCUPmMe2CH7%2FEhqm9dp0u3F5%2F0UzuqT3fANxOQlkPQhdYzhvsQoI2aaK%2BKB65DcY8RbqQwnxblDgupbPLzMCaPEqiIbzAAfD1kWR4DntBZ%2FGMwCMM1mUChKXFlm96RQSrD383V6KgG%2F%2Fkoidu5b%2FJ3DSloIWEET9IBDO6ZkijoaJgyPwzxSfP1sxkJTEAHEPFE%2FPOgVckV%2BIHAe%2BIoGf82TpFO%2Fv5ITIZR4SHuNcrh%2BTjr5bDs1%2FzKGDFQEUv3ucPNb0pbzEjofkYcAjMA4P6q2sMy6fIXcbOaOH3otbYso6DD1l9Ud2yyiFX0PBw7NE6uHP%2FVRTBBT6wzSdQM5K%2Fvm%2FyKoJ9xQtkJEJq8Na5yKFF6g6D%2BVB6pO0MTQ2PZSBS3Uglp98B6KQvuQ08nRNNcKCcil8%2FgmYyA2XiUONp69CQPLBExAm43OuaMgL9lg0mZ5NtSqKsq5uUpYMhqPc1%2BIT4BFhPLbZ55GRsMK8%2BBNyCfA9SU%2BpMOpISrxa3B4gkSMZp1iAhvGg%3D%3D&u2=Kqpur608pkuhYCit&width=2560'
  },
  {
    id: 'c05', cat: 'coffee',
    name: 'Flat White',
    desc: 'Ristretto double shot dengan microfoam susu tipis. Kuat, compact, dan sangat smooth.',
    price: 36000,
    tag: '',
    img: 'https://sspark.genspark.ai/cfimages?u1=wH8jCB6fFovAEpa5jOfTOCkCYnz7UlcWj27UaTqWg2m3tNO%2Bz7LVzP9liwZcEe4u5QlSrVH5cO2BIEJi2A7%2BoiUq%2FF93gHSNSYW4jKTsAwZCXImo4TPFHIBuAursfX8%2F4A6XTg%3D%3D&u2=8rLtm3QPYOdSmla2&width=2560'
  },
  {
    id: 'c06', cat: 'coffee',
    name: 'Espresso Tonic',
    desc: 'Shot espresso dituang perlahan di atas tonic water dingin. Layered, zingy, dan sangat Instagrammable.',
    price: 40000,
    tag: 'popular',
    img: 'https://sspark.genspark.ai/cfimages?u1=sv7X%2BQYNLz%2BNgT1jIsLnKL3H%2FkHp5i54A8Zvbtob30FX22eFraId7A6OOhwWv8m9RKGS%2BsAu9A8Ceot1tuvDhr9Bj%2Fo1jkmpCvqGYOaRRdYCVJ0QmGw%3D&u2=QjGNZeqsHXXiLXG9&width=2560'
  },

  // ---- NON-COFFEE ----
  {
    id: 'nc01', cat: 'non-coffee',
    name: 'Matcha Latte',
    desc: 'Matcha ceremonial grade dari Uji, Jepang. Diseduh dengan steamed oat milk — earthy, creamy, balance.',
    price: 42000,
    tag: 'popular',
    img: 'https://sspark.genspark.ai/cfimages?u1=ZFWaupsvaAdjSj9OHXnkekdI75zbsG87mZa8j%2Biz7UiBPPNtXXv7UUKWCS5JwDK12tJzcasBtf%2FEAQkC02jueSCpf0GTzhAH8BFIwMc756fdQII%3D&u2=XT3EmE9noira5fl9&width=2560'
  },
  {
    id: 'nc02', cat: 'non-coffee',
    name: 'Hojicha Latte',
    desc: 'Teh hojicha roasted yang nutty dan warm. Pilihan sempurna di sore hari.',
    price: 40000,
    tag: 'new',
    img: 'https://sspark.genspark.ai/cfimages?u1=bniobd%2FuAThYz4kzzbD7slC52u9%2BkPjgP1ZZOv3d%2FSLiuUw8q6h%2B8tfWSiRwHNvUQRfjW1vkYXVq%2Bs2dHPzjzobGgyh%2FvVgMeek6nynh2tvJ2Ds9PvkhSkkyC3mOk3XbA8NdR122wtnFOUpx6hhrvQhkkxkY7njXN1SZbuS83elsp9zLICJtNduCa2%2B7cuKc0y5srb9PuQcShOAt&u2=KJnywD%2BKEgou2qCr&width=2560'
  },
  {
    id: 'nc03', cat: 'non-coffee',
    name: 'Strawberry Rose Soda',
    desc: 'Sirup stroberi homemade dengan rose water & soda water — floral, fruity, dan sangat photogenic.',
    price: 35000,
    tag: '',
    img: 'https://sspark.genspark.ai/cfimages?u1=LV1CHtSMKavgnnivvN1eb%2BflR3xy%2FLyWHdDEn9qFSeIMvlezpGifn9E1EGABa%2BYU8pjdQt6KT34H7DJ4jYCZvpiC3DZ9Hy7a3A19cj3wiCBqHQtWQLAMOLpjcKvsbQRLvxA45AywdlVyKLpEj4OdKeU%2FmASECr7l8AsOYIv1cqFaSwqaCaEVdp8xFR65cxK1SCLGw5f23EtiVzIaXVlsgm9fVzzWyZc14F5n&u2=nyZnxUu1F9jxuiZf&width=2560'
  },
  {
    id: 'nc04', cat: 'non-coffee',
    name: 'Sparkling Lemonade',
    desc: 'Lemon segar, mint, honey, dan soda water. Segar abis — cocok banget siang hari.',
    price: 32000,
    tag: '',
    img: 'https://sspark.genspark.ai/cfimages?u1=2Ez8Db%2BjgOdUVRcgcmlnyPf2YGTM3JTSscUZ4uJTAM7f%2Fcr3UiEJvvqm%2Bd2exzUtza6LharL%2FxGSCWe2HlfLqLsI89biw%2FA1LzZ1WJB9ma0XPpP5bKQG%2BV0N0W1cmKtgOsejDMOYf8%2B3tONScTyV0RH066uxP2kODDtr5vF%2FouqVYdplX2xn7fiKZgVh5zsFuPGPEKjZbZCG9r8LmLmNVhLbInd8&u2=bIuspro1cXkK4sEk&width=2560'
  },

  // ---- BRUNCH/MAIN ----
  {
    id: 'b01', cat: 'brunch',
    name: 'Avocado Toast',
    desc: 'Sourdough panggang, smashed avocado seasoned, poached egg, cherry tomato, microgreens & olive oil drizzle.',
    price: 75000,
    tag: 'popular',
    img: 'https://sspark.genspark.ai/cfimages?u1=L2gXXTlxete258RWt93%2Bg82SqjabkTngcbbDLCs3zHKYxO7LeB7uaLxdVydEYxQ7irfqWveKWUgfxPArZyaU7tBU6I%2BWwQQHDAL2J%2FHWGQDgGIYqRo67PszhWOdfprAUl31JpJCkTwmiqSNHkpcI7APMWDl93hiFcSCSn6XVSxkYeCDTSMCmgJBhh06Jjm13eqBeXQk80PRw2wI76uNw2CfV7m9Fuo69prnFD7EqO4qnkF4m25EoBEsv6t9LMjhRObLaKaFKopZaRqaoYrWPxCm1qGx2KlzBTHX6HaoDFNbMVjh3mSTPOsvNUwXE2GoX5rPegnrrYydUFqrtW%2B2eo1Yt20%2B1zjmHqbCy9T0rlBbYqPhFaZrZ5RE%2FDZFMUqJ2WZsECi0VFXAosv2OkZIHy5EcK5CqL9%2FuOH8z7p3uQl2xkFHThVb4T9ilk71ONQR%2FajpnTcec&u2=eiiplTQ0ChHNeklc&width=2560'
  },
  {
    id: 'b02', cat: 'brunch',
    name: 'Eggs Benedict',
    desc: 'Canadian bacon, poached egg sempurna, English muffin, dan hollandaise sauce homemade. Brunch classic.',
    price: 85000,
    tag: 'hot',
    img: 'https://sspark.genspark.ai/cfimages?u1=O1vJRu%2Bp9Z%2F%2FIN6GMCgGt7CFCQnuN1n8RpfjwMHn0nclTfoxGHYFopWKIlFaDVqE76ypAHhmi2wSEUTrZkeU5jZMf8qI%2FTTb312AUeCGrTG1e2DttTYC2uP0HL6Zx6C8T%2FJS%2BEGSkbTTrxooqCM86XfyNt%2FepwEe%2FEQib2VczCtcZs6S6nGWgjXT7NYbjDdSfF%2BZbdYAWVVu20woZXhG7bEkbFKiAtISYdlq&u2=dqw0E0Pd%2FRifsGe4&width=2560'
  },
  {
    id: 'b03', cat: 'brunch',
    name: 'Ricotta Pancakes',
    desc: 'Pancake fluffy dengan ricotta cheese, berry compote segar, maple syrup, dan dusting gula halus.',
    price: 72000,
    tag: 'new',
    img: 'https://sspark.genspark.ai/cfimages?u1=LV1CHtSMKavgnnivvN1eb%2BflR3xy%2FLyWHdDEn9qFSeIMvlezpGifn9E1EGABa%2BYU8pjdQt6KT34H7DJ4jYCZvpiC3DZ9Hy7a3A19cj3wiCBqHQtWQLAMOLpjcKvsbQRLvxA45AywdlVyKLpEj4OdKeU%2FmASECr7l8AsOYIv1cqFaSwqaCaEVdp8xFR65cxK1SCLGw5f23EtiVzIaXVlsgm9fVzzWyZc14F5n&u2=nyZnxUu1F9jxuiZf&width=2560'
  },
  {
    id: 'b04', cat: 'brunch',
    name: 'Shakshuka',
    desc: 'Telur poached dalam saus tomat-paprika pedas manis, feta cheese, fresh cilantro & sourdough toasted.',
    price: 78000,
    tag: '',
    img: 'https://sspark.genspark.ai/cfimages?u1=2n6xgwFe2MIWyAsdLofwTa5k8%2Bx8m3Ix17fSCpQuh8rPxR4YSMrHft6A8j9YJQwI%2FbIN%2BVmK6RYg%2Bvfm6f56HRNwjo0mVcI2qs%2FjjjLznLr0OB%2FfZ1abyyZGAqu%2BhKCOSFpyCWEarU%2FHaQLC74KpOIgpY12rzy9eV9UXP0EKBMQelzrtvpFJ6DJRFFw%2Fc7yjxTeRLpuL%2B4tWPQHcCKRMahOJcJC760p4B6fDFVKdFk7EN8P5mwKZz5emgEhovh%2B8%2BvDFoyEIg%2BtkW2Se3bAQi8KimDk0k6aR&u2=Nvh9XTdVBQI6hDJ5&width=2560'
  },
  {
    id: 'b05', cat: 'brunch',
    name: 'Salmon Gravlax Bowl',
    desc: 'Salmon cured homemade, Japanese rice, edamame, cucumber, radish, & dressing yuzu-sesame.',
    price: 92000,
    tag: 'popular',
    img: 'https://sspark.genspark.ai/cfimages?u1=ad8Eoi2nNlR9zmEOXD%2BpyRlIR7SnDEaGtP%2Fcmkfb9E1E7sc0adXgAi0gZXhD%2FoNxaUPADfxsi3W0zaS2dMOa935OEMSX3xhI40s3wh05ffUVfr2FyILp3w9v38UJaLbT0rNxnyPbrWk1BVnKEKg5ibyFVifg9fdhrVZyuO%2FOtC2EJh37NZspah1lkeJ56ZA4OleTc%2FQsaoQDgePq&u2=KWBctYoR1%2B0WMZfZ&width=2560'
  },

  // ---- PASTRY ----
  {
    id: 'p01', cat: 'pastry',
    name: 'Butter Croissant',
    desc: 'Croissant all-butter klasik, laminated 27 layer, crunchy di luar, flaky & buttery di dalam.焼きたて.',
    price: 28000,
    tag: 'popular',
    img: 'https://sspark.genspark.ai/cfimages?u1=K9kWeOZTUA3gozpKZUoWhGKHdfcu9HDm%2Bgec1xQMSvHP4bHLZE%2FoZMu1vckNfWxRq2RlfHeOn4a5iHy96j3cJb%2Ft%2BD4OnDM47EO%2B0hHwjphrmH5MGVr8UZEV811yNa3U&u2=rcuvSgaG6VRhtwMT&width=2560'
  },
  {
    id: 'p02', cat: 'pastry',
    name: 'Banana Walnut Loaf',
    desc: 'Banana bread moist dengan walnut toasted dan cream cheese spread. Best paired dengan kopi filter.',
    price: 32000,
    tag: '',
    img: 'https://sspark.genspark.ai/cfimages?u1=30%2FeWwlFAE8ZZM8FQ8VOrYqnHWis45GxyTA7dOpJeCoC53fqGi2kk8bmp7zdmFqPZwyRubZeE2ZsjI2wImtR5QuaQs55xpPvvdxGTrr7g0sF30KnJkuC6SqgTf1uKyjTAg%3D%3D&u2=WAg2TWhppi2qBB0Q&width=2560'
  },
  {
    id: 'p03', cat: 'pastry',
    name: 'Matcha Basque Cheesecake',
    desc: 'Burnt Basque cheesecake dengan twist matcha ceremonial. Creamy, slightly charred top — very adult dessert.',
    price: 45000,
    tag: 'new',
    img: 'https://sspark.genspark.ai/cfimages?u1=%2FdzpiiCXSLUNmNWlTSFVTNsOnaCxpbY%2FKOC9nAWCUQ9MTRJVmTPHQ6rp%2FJdV5lx6Ej3NWyzavvPToNO2oY1BaRMrYH7czSnw2wOTZ9Qq6jKDJmJ1AKqkNl6F%2BGLU3KxnKuHVrXizmg%3D%3D&u2=ZFQhGV69V98XNQHG&width=2560'
  },
  {
    id: 'p04', cat: 'pastry',
    name: 'Pain au Chocolat',
    desc: 'Croissant puff pastry dengan dua batang dark chocolate 72% di dalamnya. Warm-served, perfect.',
    price: 32000,
    tag: 'hot',
    img: 'https://sspark.genspark.ai/cfimages?u1=lZlVwAfAAbS2dopz3FJzGKwJ4cgYMIqtXZRvvQm9WpPjaBkidJSqOTFGBWa4fzYAQEcCNVO9kAGKJM87QCIkcoimRo1v%2F35P6LUf4ppR99rr6%2Bav8%2BX%2BXM4%3D&u2=wmnkR5cuFATVLu4Y&width=2560'
  },
  {
    id: 'p05', cat: 'pastry',
    name: 'Seasonal Fruit Tart',
    desc: 'Pastry shell crispy, vanilla custard cream, dan fresh seasonal fruit. Light, elegant, dan cantik.',
    price: 38000,
    tag: '',
    img: 'https://sspark.genspark.ai/cfimages?u1=kh1DevPqoKPxQ34GUaAWwc39gRRju4wleIwITvTUERcSduwACTUz7Lwrb%2FbGKJ%2B34lpPXP9UA4UFbtpwZ891GbBqeSu14hmG2ZM5FP8PP%2FvZayMKTh5aAhPSr8si6S5b3FvO%2Fs0alR8%2Ba6hIk%2ForfJtpDHFj3gXpJHeUL541LftLmIxOCnNkyT%2BiaY4UaWLxsIwZglrtnHk%2Bk18%2BSwaV6v3rDdILEDw6CQ%3D%3D&u2=sH7QKnAhPbb%2FiAbe&width=2560'
  }
];

// ============================================================
// 2. CART STATE
// ============================================================
let cart = [];

// ============================================================
// 3. UTILITY FUNCTIONS
// ============================================================
function formatRupiah(num) {
  return 'Rp ' + num.toLocaleString('id-ID');
}

function showToast(msg, type = '') {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.className = 'toast show' + (type ? ' ' + type : '');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.className = 'toast';
  }, 2800);
}

// ============================================================
// 4. NAVBAR
// ============================================================
(function initNavbar() {
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const bars = hamburger.querySelectorAll('span');
    if (navLinks.classList.contains('open')) {
      bars[0].style.transform = 'translateY(7px) rotate(45deg)';
      bars[1].style.opacity   = '0';
      bars[2].style.transform = 'translateY(-7px) rotate(-45deg)';
    } else {
      bars.forEach(b => { b.style.transform = ''; b.style.opacity = ''; });
    }
  });

  // Close mobile menu on link click
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.querySelectorAll('span').forEach(b => { b.style.transform = ''; b.style.opacity = ''; });
    });
  });
})();

// ============================================================
// 5. MENU RENDER & TABS
// ============================================================
(function initMenu() {
  const grid = document.getElementById('menu-grid');
  const tabs = document.querySelectorAll('.tab-btn');

  function renderMenu(cat) {
    const items = MENU.filter(m => m.cat === cat);
    grid.innerHTML = '';
    items.forEach(item => {
      const inCart = cart.find(c => c.id === item.id);
      const tagHTML = item.tag ? `<span class="menu-tag tag-${item.tag}">${item.tag === 'hot' ? '🔥 Trending' : item.tag === 'new' ? '✨ New' : '⭐ Fav'}</span>` : '';
      const card = document.createElement('article');
      card.className = 'menu-card';
      card.innerHTML = `
        <div class="menu-card-img">
          <img src="${item.img}" alt="${item.name}" loading="lazy" />
          ${tagHTML}
        </div>
        <div class="menu-card-body">
          <h3 class="menu-card-name">${item.name}</h3>
          <p class="menu-card-desc">${item.desc}</p>
          <div class="menu-card-footer">
            <span class="menu-price"><sub>Rp</sub>${item.price.toLocaleString('id-ID')}</span>
            <button class="add-to-cart${inCart ? ' in-cart' : ''}" data-id="${item.id}" aria-label="Tambah ${item.name} ke pesanan">
              ${inCart ? `<i class="fas fa-check"></i> Ditambahkan` : `<i class="fas fa-plus"></i> Tambah`}
            </button>
          </div>
        </div>
      `;
      grid.appendChild(card);
    });

    // Bind add-to-cart buttons
    grid.querySelectorAll('.add-to-cart').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        addToCart(id);
        renderMenu(cat); // re-render to update button state
      });
    });
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected','false'); });
      tab.classList.add('active');
      tab.setAttribute('aria-selected','true');
      renderMenu(tab.dataset.cat);
    });
  });

  // Initial render
  renderMenu('coffee');
})();

// ============================================================
// 6. CART
// ============================================================
function addToCart(id) {
  const item = MENU.find(m => m.id === id);
  if (!item) return;
  const existing = cart.find(c => c.id === id);
  if (existing) {
    existing.qty += 1;
    showToast(`+1 ${item.name} ditambahkan`, 'success');
  } else {
    cart.push({ id: item.id, name: item.name, price: item.price, qty: 1 });
    showToast(`${item.name} ditambahkan ke pesanan ✓`, 'success');
  }
  renderCart();
  renderSummary();
  updateCartBadge();

  // Open cart sidebar on add
  openCart();
}

function removeFromCart(id) {
  cart = cart.filter(c => c.id !== id);
  renderCart();
  renderSummary();
  updateCartBadge();
  // Re-render current menu tab to update buttons
  const activeTab = document.querySelector('.tab-btn.active');
  if (activeTab) activeTab.click();
}

function changeQty(id, delta) {
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(id);
    return;
  }
  renderCart();
  renderSummary();
  updateCartBadge();
}

function getCartTotal() {
  return cart.reduce((sum, c) => sum + c.price * c.qty, 0);
}

function updateCartBadge() {
  const badge = document.getElementById('cart-badge');
  const total = cart.reduce((sum, c) => sum + c.qty, 0);
  badge.textContent = total;
  badge.classList.toggle('pulse', total > 0);
  setTimeout(() => badge.classList.remove('pulse'), 500);
}

function renderCart() {
  const body   = document.getElementById('cart-body');
  const footer = document.getElementById('cart-footer');
  const total  = document.getElementById('cart-total');

  if (cart.length === 0) {
    body.innerHTML = '<p class="cart-empty">Belum ada pesanan ditambahkan.</p>';
    footer.style.display = 'none';
    return;
  }

  footer.style.display = 'flex';
  total.textContent = formatRupiah(getCartTotal());

  body.innerHTML = cart.map(c => `
    <div class="cart-item" data-id="${c.id}">
      <div class="cart-item-info">
        <div class="cart-item-name">${c.name}</div>
        <div class="cart-item-price">${formatRupiah(c.price * c.qty)}</div>
      </div>
      <div class="cart-item-qty">
        <button class="qty-btn" data-action="minus" data-id="${c.id}" aria-label="Kurangi">−</button>
        <span class="qty-num">${c.qty}</span>
        <button class="qty-btn" data-action="plus" data-id="${c.id}" aria-label="Tambah">+</button>
      </div>
    </div>
  `).join('');

  body.querySelectorAll('.qty-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id    = btn.dataset.id;
      const delta = btn.dataset.action === 'plus' ? 1 : -1;
      changeQty(id, delta);
    });
  });
}

function renderSummary() {
  const summaryItems = document.getElementById('summary-items');
  const summaryRow   = document.getElementById('summary-total-row');
  const summaryTotal = document.getElementById('summary-total');

  if (cart.length === 0) {
    summaryItems.innerHTML = '<p class="summary-empty">Belum ada menu dipilih.<br /><small>Pilih menu dari katalog untuk estimasi harga.</small></p>';
    summaryRow.style.display = 'none';
    return;
  }

  summaryRow.style.display = 'flex';
  summaryTotal.textContent = formatRupiah(getCartTotal());
  summaryItems.innerHTML = cart.map(c => `
    <div class="summary-item">
      <span class="summary-item-name">${c.name} <small style="color:var(--warm-gray)">x${c.qty}</small></span>
      <span class="summary-item-sub">${formatRupiah(c.price * c.qty)}</span>
    </div>
  `).join('');
}

// Cart sidebar open/close
function openCart() {
  document.getElementById('cart-sidebar').classList.add('open');
  document.getElementById('cart-overlay').classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeCart() {
  document.getElementById('cart-sidebar').classList.remove('open');
  document.getElementById('cart-overlay').classList.remove('active');
  document.body.style.overflow = '';
}

document.getElementById('cart-toggle').addEventListener('click', () => {
  const isOpen = document.getElementById('cart-sidebar').classList.contains('open');
  isOpen ? closeCart() : openCart();
});
document.getElementById('cart-close').addEventListener('click', closeCart);
document.getElementById('cart-overlay').addEventListener('click', closeCart);

document.getElementById('cart-to-reservation').addEventListener('click', () => {
  closeCart();
  setTimeout(() => {
    document.getElementById('reservasi').scrollIntoView({ behavior: 'smooth' });
  }, 300);
});

document.getElementById('cart-clear').addEventListener('click', () => {
  cart = [];
  renderCart();
  renderSummary();
  updateCartBadge();
  // Re-render menu buttons
  const activeTab = document.querySelector('.tab-btn.active');
  if (activeTab) activeTab.click();
  showToast('Keranjang dikosongkan');
  closeCart();
});

// ============================================================
// 7. RESERVASI FORM & WHATSAPP BUILDER
// ============================================================
(function initReservasi() {
  const form = document.getElementById('reservasi-form');

  // Set min date to today
  const dateInput = document.getElementById('res-tanggal');
  const today = new Date().toISOString().split('T')[0];
  dateInput.min = today;

  function validateForm() {
    let valid = true;
    const fields = [
      { id: 'res-nama',    errId: 'err-nama',    msg: 'Nama tidak boleh kosong.' },
      { id: 'res-hp',      errId: 'err-hp',      msg: 'Nomor HP tidak boleh kosong.' },
      { id: 'res-tanggal', errId: 'err-tanggal', msg: 'Tanggal tidak boleh kosong.' },
      { id: 'res-jam',     errId: 'err-jam',      msg: 'Pilih jam reservasi.' },
      { id: 'res-orang',   errId: 'err-orang',   msg: 'Pilih jumlah orang.' },
    ];

    fields.forEach(f => {
      const el  = document.getElementById(f.id);
      const err = document.getElementById(f.errId);
      if (!el.value.trim()) {
        el.classList.add('error');
        err.textContent = f.msg;
        valid = false;
      } else {
        el.classList.remove('error');
        err.textContent = '';
      }
    });

    // HP validation
    const hp = document.getElementById('res-hp');
    if (hp.value && !/^[0-9+\-\s]{8,15}$/.test(hp.value.trim())) {
      hp.classList.add('error');
      document.getElementById('err-hp').textContent = 'Format nomor HP tidak valid.';
      valid = false;
    }

    return valid;
  }

  function buildWAMessage() {
    const nama    = document.getElementById('res-nama').value.trim();
    const hp      = document.getElementById('res-hp').value.trim();
    const tanggal = document.getElementById('res-tanggal').value;
    const jam     = document.getElementById('res-jam').value;
    const orang   = document.getElementById('res-orang').value;
    const area    = document.getElementById('res-area').value || 'Tidak ada preferensi';
    const catatan = document.getElementById('res-catatan').value.trim() || '-';

    // Format date nicely
    const dateObj = new Date(tanggal + 'T00:00:00');
    const dateStr = dateObj.toLocaleDateString('id-ID', {
      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    });

    // Build order list
    let orderLines = '';
    let totalEst = 0;
    if (cart.length > 0) {
      cart.forEach(c => {
        const sub = c.price * c.qty;
        totalEst += sub;
        orderLines += `\n- ${c.name} x${c.qty} = ${formatRupiah(sub)}`;
      });
    } else {
      orderLines = '\n(Belum ada estimasi pesanan)';
    }

    const msg = `Halo [Nama Cafe], saya ingin reservasi meja:

Nama: ${nama}
No. HP: ${hp}
Tanggal: ${dateStr}
Jam: ${jam} WIB
Jumlah orang: ${orang}
Area: ${area}

Estimasi Pesanan:${orderLines}
${totalEst > 0 ? `\nTotal estimasi: ${formatRupiah(totalEst)}` : ''}
Catatan: ${catatan}

Mohon konfirmasi ketersediaan meja. Terima kasih 🙏`;

    return encodeURIComponent(msg);
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateForm()) {
      showToast('Mohon lengkapi semua field yang wajib diisi.', 'error');
      return;
    }

    const waNumber = '628XXXXXXXXXX'; // ← Ganti dengan nomor WA asli
    const waMsg    = buildWAMessage();
    const waURL    = `https://wa.me/${waNumber}?text=${waMsg}`;
    window.open(waURL, '_blank', 'noopener,noreferrer');
    showToast('Membuka WhatsApp... Konfirmasi segera ya! 🎉', 'success');
  });

  // Live clear errors on input
  form.querySelectorAll('input, select, textarea').forEach(el => {
    el.addEventListener('input', () => {
      el.classList.remove('error');
      const errEl = document.getElementById('err-' + el.id.replace('res-',''));
      if (errEl) errEl.textContent = '';
    });
  });
})();

// ============================================================
// 8. LIGHTBOX
// ============================================================
(function initLightbox() {
  const lb      = document.getElementById('lightbox');
  const lbImg   = document.getElementById('lb-img');
  const lbCap   = document.getElementById('lb-caption');
  const lbClose = document.getElementById('lb-close');
  const lbPrev  = document.getElementById('lb-prev');
  const lbNext  = document.getElementById('lb-next');

  const items   = document.querySelectorAll('.gallery-item');
  let currentIdx = 0;

  const gallery = Array.from(items).map(el => ({
    src: el.dataset.src || el.querySelector('img')?.src,
    cap: el.dataset.caption || ''
  }));

  function openLightbox(idx) {
    currentIdx = idx;
    lbImg.src = gallery[idx].src;
    lbImg.alt = gallery[idx].cap;
    lbCap.textContent = gallery[idx].cap;
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
    lbImg.style.animation = 'none';
    void lbImg.offsetWidth;
    lbImg.style.animation = '';
  }

  function closeLightbox() {
    lb.classList.remove('open');
    document.body.style.overflow = '';
  }

  function showPrev() {
    currentIdx = (currentIdx - 1 + gallery.length) % gallery.length;
    openLightbox(currentIdx);
  }

  function showNext() {
    currentIdx = (currentIdx + 1) % gallery.length;
    openLightbox(currentIdx);
  }

  items.forEach((el, idx) => {
    el.addEventListener('click', () => openLightbox(idx));
  });

  lbClose.addEventListener('click', closeLightbox);
  lbPrev.addEventListener('click', showPrev);
  lbNext.addEventListener('click', showNext);
  lb.addEventListener('click', (e) => {
    if (e.target === lb) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft')  showPrev();
    if (e.key === 'ArrowRight') showNext();
  });
})();

// ============================================================
// 9. SMOOTH SCROLL ANCHOR FIX (offset for sticky navbar)
// ============================================================
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const navH   = document.getElementById('navbar').offsetHeight;
      const offset = target.getBoundingClientRect().top + window.scrollY - navH - 12;
      window.scrollTo({ top: offset, behavior: 'smooth' });
    });
  });
})();

// ============================================================
// 10. INTERSECTION OBSERVER — fade-in sections
// ============================================================
(function initFadeIn() {
  const style = document.createElement('style');
  style.textContent = `
    .fade-target { opacity: 0; transform: translateY(28px); transition: opacity .65s ease, transform .65s ease; }
    .fade-target.visible { opacity: 1; transform: none; }
  `;
  document.head.appendChild(style);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  const targets = document.querySelectorAll(
    '.about-text, .about-gallery, .menu-card, .reservasi-form-card, .reservasi-summary, .kontak-card, .map-wrapper, .pillar, .summary-card, .info-card'
  );
  targets.forEach((el, i) => {
    el.classList.add('fade-target');
    el.style.transitionDelay = (i % 4) * 0.1 + 's';
    observer.observe(el);
  });
})();

// ============================================================
// 12. ACTIVE NAV LINK ON SCROLL
// ============================================================
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navAs    = document.querySelectorAll('.nav-links a');

  function setActive() {
    const scrollY = window.scrollY;
    sections.forEach(sec => {
      const top    = sec.offsetTop - 90;
      const bottom = top + sec.offsetHeight;
      const id     = sec.getAttribute('id');
      if (scrollY >= top && scrollY < bottom) {
        navAs.forEach(a => {
          a.classList.toggle('active-link', a.getAttribute('href') === '#' + id);
        });
      }
    });
  }

  window.addEventListener('scroll', setActive, { passive: true });
  setActive();
})();
window.addEventListener('DOMContentLoaded', () => {
  // Force navbar check on load
  if (window.scrollY > 60) {
    document.getElementById('navbar').classList.add('scrolled');
  }
});
