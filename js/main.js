(function () {
  // Sticky nav shadow + mobile menu
  var nav = document.querySelector('.nav');
  var burger = document.querySelector('.burger');
  if (nav) {
    var onScroll = function () { nav.classList.toggle('scrolled', window.scrollY > 10); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }
  if (burger) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.querySelectorAll('.nav-links a').forEach(function (a) {
      a.addEventListener('click', function () { nav.classList.remove('open'); });
    });
  }

  // Reveal on scroll
  var els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add('in'); });
  }

  // Legal pages: highlight current section in table of contents
  var tocLinks = document.querySelectorAll('.toc a');
  if (tocLinks.length && 'IntersectionObserver' in window) {
    var map = {};
    tocLinks.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          tocLinks.forEach(function (a) { a.classList.remove('active'); });
          var link = map[e.target.id];
          if (link) link.classList.add('active');
        }
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    document.querySelectorAll('.legal-body section[id]').forEach(function (s) { so.observe(s); });
  }

  // Contact form: submitted to Netlify Forms. If that fails (e.g. opened locally), fall back to the visitor's mail app.
  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var d = new FormData(form);
      var btn = form.querySelector('button[type=submit]');
      var ok = form.querySelector('.form-success');
      btn.disabled = true; btn.textContent = 'Sending…';
      fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(d).toString()
      }).then(function (r) {
        if (!r.ok) throw new Error(r.status);
        ok.style.display = 'block';
        form.reset();
      }).catch(function () {
        var subject = '[' + d.get('topic') + '] ' + d.get('subject');
        var body = 'Name: ' + d.get('name') + '\nEmail: ' + d.get('email') + '\nTopic: ' + d.get('topic') + '\n\n' + d.get('message');
        window.location.href = 'mailto:support@holidate.app?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      }).then(function () { btn.disabled = false; btn.textContent = 'Send message ✈️'; });
    });
  }

  // Coming soon page: tailor the message to the store button that was clicked, and handle the waitlist form.
  var soonTitle = document.getElementById('soon-title');
  if (soonTitle) {
    var store = new URLSearchParams(window.location.search).get('store');
    var copy = {
      ios: { eyebrow: '📱 Coming to iPhone', title: 'Holidate for iOS is <span class="grad-text">coming soon.</span>', sub: "We're getting Holidate ready for the App Store. Join the waitlist and we'll email you the moment it's available for iPhone." },
      android: { eyebrow: '🤖 Coming to Android', title: 'Holidate for Android is <span class="grad-text">coming soon.</span>', sub: "We're getting Holidate ready for Google Play. Join the waitlist and we'll email you the moment it's available for Android." }
    }[store];
    if (copy) {
      document.getElementById('soon-eyebrow').textContent = copy.eyebrow;
      soonTitle.innerHTML = copy.title;
      document.getElementById('soon-sub').textContent = copy.sub;
      document.getElementById('platform').value = store;
      var badge = document.querySelector('.soon-badge[data-platform="' + store + '"]');
      if (badge) badge.classList.add('picked');
    } else {
      document.querySelectorAll('.soon-badge').forEach(function (b) { b.classList.add('picked'); });
    }
  }
  var wl = document.getElementById('waitlist-form');
  if (wl) {
    wl.addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (!wl.checkValidity()) { wl.reportValidity(); return; }
      var btn = wl.querySelector('button');
      btn.disabled = true; btn.textContent = 'Joining…';
      fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(wl)).toString()
      }).then(function (r) {
        if (!r.ok) throw new Error(r.status);
        wl.style.display = 'none';
        document.getElementById('waitlist-success').style.display = 'block';
      }).catch(function () {
        btn.disabled = false; btn.textContent = 'Notify me';
        alert('Sorry, something went wrong. Please try again or email support@holidate.app.');
      });
    });
  }

  // Footer year
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
