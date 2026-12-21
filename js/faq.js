function initMessageForm() {
  const form = document.getElementById('message-form');
  const done = document.getElementById('form-success');
  if (!form || !done) return;
  const errorEl = document.getElementById('form-error');
  const submitBtn = document.getElementById('form-submit');
  
  const resetBtn = document.getElementById('form-reset');

  // Attachments: shown as a list with a remove button for each file.
  // Limits are checked here before anything is sent.
  const MAX_FILES = 5;
  const MAX_MB = 10;
  const fileInput = document.getElementById('attachment');
  const fileError = document.getElementById('file-error');
  const fileList = document.getElementById('file-list');
  let clearFiles = () => {};

  if (fileInput && fileError && fileList && typeof DataTransfer !== 'undefined') {
    let selected = [];

    const sizeText = b => b >= 1048576 ? (b / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(b / 1024)) + ' KB';

    // Keep the real file input in step with our list, so the right files get sent.
    function syncInput() {
      const dt = new DataTransfer();
      selected.forEach(f => dt.items.add(f));
      fileInput.files = dt.files;
    }

    function renderFiles() {
      fileList.innerHTML = '';
      selected.forEach((f, i) => {
        const li = document.createElement('li');
        li.className = 'file-item';
        const name = document.createElement('span');
        name.className = 'file-name';
        name.textContent = f.name;
        const size = document.createElement('span');
        size.className = 'file-size';
        size.textContent = sizeText(f.size);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'file-remove';
        btn.setAttribute('aria-label', 'Remove ' + f.name);
        btn.textContent = '\u00d7';
        btn.addEventListener('click', () => {
          selected.splice(i, 1);
          fileError.hidden = true;
          syncInput();
          renderFiles();
          fileInput.focus();
        });
        li.append(name, size, btn);
        fileList.appendChild(li);
      });
      fileList.hidden = selected.length === 0;
    }

    clearFiles = () => { selected = []; fileError.hidden = true; renderFiles(); };

    fileInput.addEventListener('change', () => {
      fileError.hidden = true;
      const problems = [];
      Array.from(fileInput.files).forEach(f => {
        const dupe = selected.some(s => s.name === f.name && s.size === f.size && s.lastModified === f.lastModified);
        if (dupe) return;
        if (f.size > MAX_MB * 1024 * 1024) { problems.push(`"${f.name}" is larger than ${MAX_MB} MB.`); return; }
        if (selected.length >= MAX_FILES) { problems.push(`You can attach up to ${MAX_FILES} files.`); return; }
        selected.push(f);
      });
      if (problems.length) { fileError.textContent = Array.from(new Set(problems)).join(' '); fileError.hidden = false; }
      syncInput();
      renderFiles();
    });
  }

  function showThanks(sent) {
    form.reset();
    form.hidden = true;
    errorEl.hidden = true;
    clearFiles();
    
    done.hidden = false;
    done.focus();
  }

  form.addEventListener('submit', async e => {
    e.preventDefault();
    errorEl.hidden = true;
    const action = (form.getAttribute('action') || '').trim();

    // Not connected to a form service yet: preview the confirmation only.
    if (!action || action === '#') {
      showThanks(false);
      return;
    }

    submitBtn.disabled = true;
    const label = submitBtn.textContent;
    submitBtn.textContent = 'Sending\u2026';
    try {
      const forminit = new Forminit();
      const { error } = await forminit.submit('yjk412mvrnc', new FormData(form));
      if (error) throw new Error(error.message);
      showThanks(true);
    } catch (err) {
      errorEl.hidden = false;   // keep what they typed so nothing is lost
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = label;
    }
  });

  resetBtn && resetBtn.addEventListener('click', () => {
    done.hidden = true;
    form.hidden = false;
    const first = form.querySelector('input, textarea');
    first && first.focus();
  });
}

function initFaqAccordion() {
  document.querySelectorAll('.faq-item').forEach(item => {
    const btn = item.querySelector('.faq-question');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
      if (!wasOpen) item.classList.add('open');
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initFaqAccordion();
  initMessageForm();
});
