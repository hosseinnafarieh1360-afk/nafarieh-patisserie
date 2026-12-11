document.addEventListener('DOMContentLoaded', () => {
  // Mobile Navigation Toggle
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }

  // Portfolio Category Filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioCards = document.querySelectorAll('.portfolio-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const category = btn.getAttribute('data-filter');
      portfolioCards.forEach(card => {
        if (category === 'all' || card.getAttribute('data-category') === category) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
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

      const message = `سلام خانم نفریه عزیز، از طریق وب‌سایت Nafarieh Pâtisserie برای ثبت سفارش پیام می‌دهم:%0A` +
        `• نام: ${name}%0A` +
        `• محدوده ارسال: ${area}%0A` +
        `• نوع سفارش: ${product}%0A` +
        `• تاریخ مراسم/تحویل: ${eventDate || 'تعیین نشده'}%0A` +
        `• توضیحات: ${notes || 'ندارد'}`;

      // Phone number from Instagram bio: 09371400273 -> +989371400273
      window.open(`https://wa.me/989371400273?text=${message}`, '_blank');
    });
  }
});
