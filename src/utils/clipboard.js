let toastHideTimer = null;
let toastRemoveTimer = null;

export async function copyToClipboard(text) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below for restricted contexts
    }
  }

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.top = '-9999px';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();

  let copied = false;
  try {
    copied = document.execCommand('copy');
  } catch {
    copied = false;
  }
  textarea.remove();
  return copied;
}

export function showToast(message) {
  const region = document.getElementById('toast-region');
  if (!region) return;

  clearTimeout(toastHideTimer);
  clearTimeout(toastRemoveTimer);

  region.innerHTML = '';
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  region.appendChild(toast);

  requestAnimationFrame(() => {
    toast.classList.add('is-visible');
  });

  toastHideTimer = setTimeout(() => {
    toast.classList.remove('is-visible');
    toastRemoveTimer = setTimeout(() => {
      if (toast.parentNode === region) {
        toast.remove();
      }
    }, 220);
  }, 2400);
}
