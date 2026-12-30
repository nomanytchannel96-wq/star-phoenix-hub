const input = document.getElementById('fileInput');
const list = document.getElementById('files');
input.addEventListener('change', () => {
  list.innerHTML = '';
  [...input.files].forEach(f => {
    const div = document.createElement('div');
    div.className = 'card';
    div.textContent = f.name;
    if (f.type.startsWith('video/')) {
      const v = document.createElement('video');
      v.src = URL.createObjectURL(f); v.controls = true; v.style.width = '100%';
      div.appendChild(v);
    }
    list.appendChild(div);
  });
});
document.getElementById('shareForm').addEventListener('submit', e => { e.preventDefault(); alert('لنک بھیج دیا گیا'); });
