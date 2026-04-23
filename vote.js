const voted = JSON.parse(sessionStorage.getItem('voted') || '{}');
let currentBtn = null;
let currentId = null;

function handleVote(btn) {
  const id = btn.dataset.id;
  const cat = btn.dataset.cat;

  if (voted[cat]) {
    showToast('本日の投票は完了しています。明日またご投票ください。');
    return;
  }

  currentBtn = btn;
  currentId = id;

  const card = btn.closest('.fcard, .profile__info-col');
  const name = card?.querySelector('.fcard__name, .profile__name')?.textContent?.replace(/\n/g, ' ').trim() || '';
  document.getElementById('modalCat').textContent = cat === 'miss' ? 'MISS' : 'MISTER';
  document.getElementById('modalName').textContent = name;
  document.getElementById('modal').classList.add('open');
  document.getElementById('overlay').classList.add('open');
}

function confirmVote() {
  const cat = currentBtn.dataset.cat;
  voted[cat] = currentId;
  sessionStorage.setItem('voted', JSON.stringify(voted));
  closeModal();
  disableVotedButtons(cat);
  showToast('投票しました！明日またご投票ください');
}

function closeModal() {
  document.getElementById('modal').classList.remove('open');
  document.getElementById('overlay').classList.remove('open');
}

function disableVotedButtons(cat) {
  document.querySelectorAll(`.vote-btn[data-cat="${cat}"]`).forEach(btn => {
    btn.disabled = true;
    btn.textContent = '投票済み';
  });
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}

// 読み込み時に投票済みを反映
window.addEventListener('DOMContentLoaded', () => {
  Object.keys(voted).forEach(cat => disableVotedButtons(cat));
});
