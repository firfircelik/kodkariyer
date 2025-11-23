document.addEventListener('DOMContentLoaded', () => {
  // Copy buttons for code blocks
  document.querySelectorAll('pre.code').forEach(pre => {
    const btn = document.createElement('button');
    btn.className = 'copy-btn';
    btn.textContent = 'Kopyala';
    btn.addEventListener('click', () => {
      const text = pre.innerText;
      navigator.clipboard.writeText(text).then(() => {
        btn.textContent = 'Kopyalandı!';
        setTimeout(() => btn.textContent = 'Kopyala', 1200);
      });
    });
    pre.appendChild(btn);
  });

  // Simple quiz evaluation
  document.querySelectorAll('.quiz').forEach(q => {
    const submit = q.querySelector('button[data-action="submit"]');
    const res = q.querySelector('.result');
    if (submit) {
      submit.addEventListener('click', () => {
        let total = 0, correct = 0;
        q.querySelectorAll('.question').forEach(question => {
          total++;
          const answer = question.querySelector('input[type="radio"][data-correct="true"]');
          const checked = question.querySelector('input[type="radio"]:checked');
          if (answer && checked && checked === answer) correct++;
        });
        res.textContent = `Skor: ${correct}/${total}`;
      });
    }
  });

  // Theme toggle placeholder
  const toggle = document.getElementById('themeToggle');
  if (toggle) {
    toggle.addEventListener('click', () => {
      document.documentElement.classList.toggle('theme-light');
    });
  }
});

