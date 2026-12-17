const scenes = [...document.querySelectorAll('.scene')];
const chapterNames = ['FLIGHT 86997 · A SMALL BEGINNING','THE APOLOGY','THE EFFORT','THE TIMELINE','THE PHOTO ARCHIVE','THE LITTLE THINGS','THE SOUNDTRACK','A LETTER'];
function showScene(id) {
  const index = scenes.findIndex(scene => scene.id === id);
  if (index < 0) return;
  scenes.forEach((scene, i) => scene.classList.toggle('active', i === index));
  document.querySelector('#chapter-label').textContent = chapterNames[index];
  window.scrollTo({top: 0, behavior: 'smooth'});
}
document.querySelectorAll('[data-next]').forEach(button => {
  button.addEventListener('click', () => showScene(button.dataset.next));
});
document.querySelectorAll('[data-note]').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelector('#note-text').textContent = button.dataset.note;
    document.querySelector('#note-dialog').showModal();
  });
});
document.querySelector('#close-dialog').addEventListener('click', () => document.querySelector('#note-dialog').close());

function spotifySearch() {
  const query = document.querySelector('#spotify-search').value.trim();
  if (!query) {
    document.querySelector('#spotify-search').focus();
    return;
  }
  window.open('https://open.spotify.com/search/' + encodeURIComponent(query), '_blank', 'noopener,noreferrer');
}
document.querySelector('#spotify-search-button').addEventListener('click', spotifySearch);
document.querySelector('#spotify-search').addEventListener('keydown', event => {
  if (event.key === 'Enter') spotifySearch();
});

document.querySelector('#spotify-embed-button').addEventListener('click', () => {
  const input = document.querySelector('#spotify-link').value.trim();
  const error = document.querySelector('#spotify-error');
  const player = document.querySelector('#spotify-player');
  error.textContent = '';
  // Accept only Spotify track, album, playlist or episode share links.
  let url;
  try { url = new URL(input); } catch { error.textContent = 'That link does not look right. Copy the Spotify Share link and try again.'; return; }
  if (!['open.spotify.com','www.open.spotify.com'].includes(url.hostname)) {
    error.textContent = 'Please use a link from open.spotify.com.';
    return;
  }
  const match = url.pathname.match(/^\/(track|album|playlist|episode)\/([A-Za-z0-9]+)\/?$/);
  if (!match) {
    error.textContent = 'Please paste a Spotify link to a track, album, playlist or episode.';
    return;
  }
  const [, type, id] = match;
  const iframe = document.createElement('iframe');
  iframe.title = 'Spotify player';
  iframe.loading = 'lazy';
  iframe.allow = 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';
  iframe.src = `https://open.spotify.com/embed/${type}/${id}?utm_source=generator`;
  player.replaceChildren(iframe);
  player.hidden = false;
  player.scrollIntoView({behavior:'smooth', block:'center'});
});

// A hidden radio-check surprise, opened by tapping the moon on the first page.
document.querySelector('#radio-check').addEventListener('click', () => {
  document.querySelector('#note-text').textContent =
    'Flight 86997, radio check. Captain Sid here. No emergency, no hidden request, and no pressure to reply. Just a reminder that you matter, that I am on your side, and that I intend to show that through my actions. Over and out. ♡';
  document.querySelector('#note-dialog').showModal();
});

// Tap a photograph to enlarge it. Original images remain in assets/photos.
const photoLightbox = document.createElement('div');
photoLightbox.className = 'photo-lightbox';
photoLightbox.setAttribute('role', 'dialog');
photoLightbox.setAttribute('aria-modal', 'true');
photoLightbox.setAttribute('aria-label', 'Photo memory');
photoLightbox.innerHTML = '<button class="photo-lightbox-close" type="button" aria-label="Close photo">×</button><figure><img alt=""><figcaption></figcaption></figure>';
document.body.appendChild(photoLightbox);
const enlargedPhoto = photoLightbox.querySelector('img');
const photoCaption = photoLightbox.querySelector('figcaption');
function closePhoto() {
  photoLightbox.classList.remove('open');
  document.body.style.overflow = '';
}
document.querySelectorAll('.photo-memory').forEach(card => {
  card.addEventListener('click', () => {
    enlargedPhoto.src = card.dataset.photo;
    enlargedPhoto.alt = card.querySelector('img').alt;
    photoCaption.textContent = card.dataset.caption;
    photoLightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
});
photoLightbox.querySelector('.photo-lightbox-close').addEventListener('click', closePhoto);
photoLightbox.addEventListener('click', event => {
  if (event.target === photoLightbox) closePhoto();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closePhoto();
});
