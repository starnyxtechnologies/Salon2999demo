
(function(){
  const cfg = window.AUREA_CONFIG || {};
  document.querySelectorAll('[data-studio-name]').forEach(el => el.textContent = cfg.studioName || 'Auréa Beauty Studio');
  document.querySelectorAll('[data-address-line1]').forEach(el => el.textContent = cfg.addressLine1 || 'Demo Address');
  document.querySelectorAll('[data-address-line2]').forEach(el => el.textContent = cfg.addressLine2 || 'Pune, Maharashtra, India');
  document.querySelectorAll('[data-open-hours]').forEach(el => el.textContent = cfg.openHours || 'Mon-Sun · 10 AM - 8 PM');
  document.querySelectorAll('[data-email]').forEach(el => { el.textContent = cfg.email || 'hello@example.com'; if(el.tagName==='A') el.href='mailto:'+(cfg.email || 'hello@example.com'); });

  const mapLinks = document.querySelectorAll('[data-map-link]');
  mapLinks.forEach(el => el.href = cfg.mapsUrl || 'https://www.google.com/maps/search/beauty+salon+pune');
  const instaLinks = document.querySelectorAll('[data-instagram-link]');
  instaLinks.forEach(el => {
    if(cfg.instagramUrl){ el.href = cfg.instagramUrl; } else { el.href = '#'; el.addEventListener('click',e=>{e.preventDefault(); alert('Replace the demo Instagram URL in config.js with the real business profile.');}); }
  });
  const phoneLinks = document.querySelectorAll('[data-phone-link]');
  phoneLinks.forEach(el => {
    if(cfg.phoneNumber){ el.href = 'tel:' + cfg.phoneNumber; } else { el.href = '#'; el.addEventListener('click',e=>{e.preventDefault(); alert('Replace the demo phone number in config.js.');}); }
  });

  function buildWhatsAppText(service, extras){
    const lines = [
      `Hello, I am interested in ${service || 'an appointment'} at ${cfg.studioName || 'Auréa Beauty Studio'}.`
    ];
    if(extras){
      Object.entries(extras).forEach(([key,val]) => { if(val) lines.push(`${key}: ${val}`); });
    }
    lines.push('Please share available slots and pricing.');
    return lines.join('\n');
  }

  document.querySelectorAll('[data-wa-service]').forEach(btn => {
    btn.addEventListener('click', function(e){
      e.preventDefault();
      const service = this.getAttribute('data-wa-service');
      const text = buildWhatsAppText(service);
      if(!cfg.whatsappNumber){
        alert('Add the real WhatsApp number in config.js to activate this enquiry.\n\nPreview message:\n\n' + text);
        return;
      }
      const url = `https://wa.me/${cfg.whatsappNumber}?text=${encodeURIComponent(text)}`;
      window.open(url, '_blank', 'noopener');
    });
  });

  const apptForm = document.querySelector('[data-appointment-form]');
  if(apptForm){
    apptForm.addEventListener('submit', function(e){
      e.preventDefault();
      const fd = new FormData(apptForm);
      const extras = {
        'Name': fd.get('name'),
        'Service': fd.get('service'),
        'Preferred Date': fd.get('date'),
        'Preferred Time': fd.get('time'),
        'Phone': fd.get('phone'),
        'Occasion': fd.get('occasion'),
        'Message': fd.get('message')
      };
      const text = buildWhatsAppText(fd.get('service') || 'an appointment', extras);
      if(!cfg.whatsappNumber){
        alert('Demo mode: add a real WhatsApp number in config.js to send the enquiry.\n\nPreview message:\n\n' + text);
        return;
      }
      const url = `https://wa.me/${cfg.whatsappNumber}?text=${encodeURIComponent(text)}`;
      window.open(url, '_blank', 'noopener');
    });
  }

  // Menu
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  if(navToggle && navMenu){
    navToggle.addEventListener('click', ()=> navMenu.classList.toggle('open'));
    navMenu.querySelectorAll('a').forEach(a=>a.addEventListener('click', ()=>navMenu.classList.remove('open')));
  }

  // Reveal on scroll
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{ if(entry.isIntersecting) entry.target.classList.add('revealed'); });
  },{threshold:0});
  document.querySelectorAll('.reveal').forEach(el=>{io.observe(el);el.classList.add('motion-ready');});

  // Counters
  document.querySelectorAll('[data-count-to]').forEach(el=>{
    const end = parseInt(el.getAttribute('data-count-to'),10) || 0;
    let done = false;
    const observer = new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(done || !entry.isIntersecting) return;
        done = true;
        const start = performance.now();
        const dur = 1200;
        const step = now => {
          const p = Math.min((now-start)/dur,1);
          el.textContent = Math.round(end * (0.15 + 0.85*p));
          if(p<1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    }, {threshold: 0.5});
    observer.observe(el);
  });

  }

  // Service filters
  const filterGroups = document.querySelectorAll('[data-filter-group]');
  filterGroups.forEach(group=>{
    const buttons = group.querySelectorAll('[data-filter]');
    const cards = document.querySelectorAll(group.getAttribute('data-target'));
    buttons.forEach(btn=>btn.addEventListener('click', ()=>{
      buttons.forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      const value = btn.getAttribute('data-filter');
      cards.forEach(card=>{
        const tags = (card.getAttribute('data-tags') || '').split(',');
        card.style.display = (value==='all' || tags.includes(value)) ? '' : 'none';
      });
    }));
  });

  // Lightbox
  const lb = document.querySelector('.lightbox');
  if(lb){
    const img = lb.querySelector('img');
    const caption = lb.querySelector('[data-lightbox-caption]');
    const items = Array.from(document.querySelectorAll('[data-lightbox-item]'));
    let current = 0;
    function openAt(index){
      current = index;
      const src = items[index].getAttribute('data-lightbox-src');
      const cap = items[index].getAttribute('data-lightbox-caption') || '';
      img.src = src; caption.textContent = cap; lb.classList.add('open'); document.body.classList.add('lb-open');
    }
    function closeLb(){ lb.classList.remove('open'); document.body.classList.remove('lb-open'); }
    function move(dir){ current = (current + dir + items.length) % items.length; openAt(current); }
    items.forEach((item,index)=> item.addEventListener('click', ()=>openAt(index)));
    lb.querySelector('[data-close-lightbox]').addEventListener('click', closeLb);
    lb.querySelector('[data-prev-lightbox]').addEventListener('click', ()=>move(-1));
    lb.querySelector('[data-next-lightbox]').addEventListener('click', ()=>move(1));
    lb.addEventListener('click', e=>{ if(e.target===lb) closeLb(); });
    document.addEventListener('keydown', e=>{
      if(!lb.classList.contains('open')) return;
      if(e.key==='Escape') closeLb();
      if(e.key==='ArrowRight') move(1);
      if(e.key==='ArrowLeft') move(-1);
    });
  }
})();
