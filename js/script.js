const $ = id => document.getElementById(id);

// 1. Mobile menu
$('menu').onclick = () => $('menu').setAttribute('aria-expanded', $('nav').classList.toggle('open'));

// 2. Dark / light mode (remembered between pages)
function setTheme(dark) {
  document.body.classList.toggle('dark', dark);
  $('theme').textContent = dark ? 'Light mode' : 'Dark mode';
}
setTheme(localStorage.getItem('theme') === 'dark');
$('theme').onclick = () => {
  const dark = !document.body.classList.contains('dark');
  localStorage.setItem('theme', dark ? 'dark' : 'light');
  setTheme(dark);
};

// 3. Image slider
if ($('slide')) {
  let n = 1;
  const show = step => { n = (n - 1 + step + 3) % 3 + 1; $('slide').src = `images/slide${n}.svg`; };
  $('next').onclick = () => show(1);
  $('prev').onclick = () => show(-1);
}

// 4. Search, filter and reservation pop-up
if ($('search')) {
  const books = document.querySelectorAll('.book');
  const filter = () => {
    let shown = 0;
    books.forEach(b => {
      const match = b.querySelector('h3').textContent.toLowerCase().includes($('search').value.trim().toLowerCase())
        && (!$('cat').value || b.dataset.cat === $('cat').value);
      b.hidden = !match;
      if (match) shown++;
    });
    $('count').textContent = shown ? `${shown} book(s) found` : 'No books found. Try another title or category.';
  };
  $('search').oninput = $('cat').onchange = filter;
  filter();
  document.querySelectorAll('.reserve').forEach(btn => btn.onclick = () => {
    $('msg').textContent = `"${btn.parentElement.querySelector('h3').textContent}" reserved (demo). Collect it at the front desk.`;
    $('popup').showModal();
    btn.textContent = 'Reserved';
    btn.disabled = true;
  });
}

// 5. Form validation
if ($('form')) {
  const rules = {
    name: [v => v.length >= 3, 'Enter at least 3 characters.'],
    email: [v => /^\S+@\S+\.\S+$/.test(v), 'Enter a valid email address.'],
    message: [v => v.length >= 10, 'Write at least 10 characters.']
  };
  $('form').onsubmit = e => {
    e.preventDefault();
    let valid = true;
    for (const [id, [test, error]] of Object.entries(rules)) {
      const ok = test($(id).value.trim());
      $(id).nextElementSibling.textContent = ok ? '' : error;
      valid = valid && ok;
    }
    $('done').textContent = valid ? 'Message checked and accepted (demo, nothing is sent).' : '';
    if (valid) $('form').reset();
  };
}
