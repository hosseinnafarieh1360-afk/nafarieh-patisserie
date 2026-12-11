document.addEventListener('DOMContentLoaded', () => {
  // Mobile Navigation Toggle
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  const setMenuState = (isOpen) => {
    if (!menuToggle || !navLinks) return;
    navLinks.classList.toggle('open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  };

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      setMenuState(!navLinks.classList.contains('open'));
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => setMenuState(false));
    });

    document.addEventListener('click', (e) => {
      if (navLinks.classList.contains('open') && !navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
        setMenuState(false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinks.classList.contains('open')) {
        setMenuState(false);
      }
    });
  }

  // Portfolio Category Filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioCards = document.querySelectorAll('.portfolio-card');

  filterBtns.forEach(btn => {
    btn.setAttribute('aria-pressed', String(btn.classList.contains('active')));
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');

      const category = btn.getAttribute('data-filter');
      portfolioCards.forEach(card => {
        const matches = category === 'all' || card.getAttribute('data-category') === category;
        card.classList.toggle('is-hidden', !matches);
      });
    });
  });

  // Direct WhatsApp Order Builder Form
  const orderForm = document.getElementById('quickOrderForm');
  if (orderForm) {
    orderForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('custName').value.trim();
      const area = document.getElementById('custArea').value;
      const product = document.getElementById('custProduct').value;
      const eventDate = document.getElementById('custDate').value.trim();
      const notes = document.getElementById('custNotes').value.trim();

      const message = [
        'سلام خانم نفریه عزیز، از طریق وب‌سایت Nafarieh Pâtisserie برای ثبت سفارش پیام می‌دهم:',
        `• نام: ${name}`,
        `• محدوده ارسال: ${area}`,
        `• نوع سفارش: ${product}`,
        `• تاریخ مراسم/تحویل: ${eventDate || 'تعیین نشده'}`,
        `• توضیحات: ${notes || 'ندارد'}`
      ].join('\n');

      // Phone number from Instagram bio: 09371400273 -> +989371400273
      window.open(`https://wa.me/989371400273?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    });
  }
});
