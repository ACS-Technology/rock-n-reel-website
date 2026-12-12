const lightbox = document.querySelector('.photo-lightbox');
const enlarged = lightbox.querySelector('img');
const caption = lightbox.querySelector('.photo-caption');
const controls = lightbox.querySelector('.photo-controls');
let currentGallery;
let lightboxIndex = 0;

function showEnlarged(index) {
  const { photos } = currentGallery;
  lightboxIndex = (index + photos.length) % photos.length;
  const { src, description } = photos[lightboxIndex];
  enlarged.src = src;
  enlarged.alt = description;
  caption.textContent = photos.length > 1
    ? (lightboxIndex + 1) + ' / ' + photos.length + ' · ' + description
    : description;
}

document.querySelectorAll('[data-photo-gallery]').forEach(gallery => {
  const featured = gallery.querySelector('.photo-featured');
  const main = featured.querySelector('img');
  const thumbs = gallery.querySelector('.photo-thumbs');
  const buttons = thumbs ? [...thumbs.querySelectorAll('button')] : [];
  const photos = buttons.map(button => {
    const image = button.querySelector('img');
    return {
      src: image.src, width: Number(image.getAttribute('width')),
      height: Number(image.getAttribute('height')),
      description: button.getAttribute('aria-label').slice('Show photo: '.length)
    };
  });
  if (!photos.length) photos.push({ src: main.src, description: main.alt });
  let selected = 0;

  buttons.forEach((button, index) => {
    button.addEventListener('click', () => {
      const photo = photos[index];
      selected = index;
      buttons.forEach((item, position) => item.setAttribute('aria-pressed', position === index));
      main.width = photo.width;
      main.height = photo.height;
      main.alt = photo.description;
      main.src = photo.src;
      featured.href = photo.src;
      featured.setAttribute('aria-label', 'Enlarge photo: ' + photo.description);
    });
  });
  if (thumbs) thumbs.hidden = false;

  if (typeof lightbox.showModal !== 'function') return;
  featured.setAttribute('aria-haspopup', 'dialog');
  featured.setAttribute('aria-label', 'Enlarge photo: ' + main.alt);
  featured.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    currentGallery = { photos, featured };
    controls.hidden = photos.length < 2;
    showEnlarged(selected);
    lightbox.showModal();
  });
});

controls.querySelectorAll('button').forEach(button => {
  button.addEventListener('click', () => showEnlarged(lightboxIndex + Number(button.dataset.photoStep)));
});
lightbox.addEventListener('keydown', event => {
  if (controls.hidden || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  showEnlarged(lightboxIndex + (event.key === 'ArrowLeft' ? -1 : 1));
});
lightbox.addEventListener('close', () => currentGallery?.featured.focus());
