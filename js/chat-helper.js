
function openChatWithClipboard(question) {
  try {
    const url = 'https://chat.openai.com/?q=' + encodeURIComponent(question);
    window.open(url, '_blank');
  } catch (e) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(question).catch(function () {});
      }
    } catch (e) {}
    window.open('https://chat.openai.com', '_blank');
  }
  try {
    var t = document.createElement('div');
    t.textContent = 'Opening ChatGPT — if nothing appears, paste (Ctrl+V) to send question.';
    Object.assign(t.style, {
      position: 'fixed',
      right: '18px',
      bottom: '18px',
      background: '#222',
      color: '#fff',
      padding: '8px 12px',
      borderRadius: '6px',
      fontSize: '13px',
      zIndex: 99999,
      opacity: '0.95',
    });
    document.body.appendChild(t);
    setTimeout(function () {
      t.remove();
    }, 2000);
  } catch (e) {}
}
