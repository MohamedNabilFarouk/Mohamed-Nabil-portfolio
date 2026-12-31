const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav');
const setMenu = (open) => {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
};
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });

document.querySelectorAll('.viewer').forEach((viewer) => {
  const image = viewer.querySelector('.screen img');
  viewer.querySelectorAll('.tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      viewer.querySelectorAll('.tab').forEach((t) => t.setAttribute('aria-pressed', t === tab));
      image.src = tab.dataset.src;
      image.alt = tab.dataset.alt;
    });
  });
});

const zoom = document.querySelector('.zoom');
const zoomImage = zoom.querySelector('img');
document.querySelectorAll('.screen, .phone').forEach((button) => {
  button.addEventListener('click', () => {
    const image = button.querySelector('img');
    zoomImage.src = image.src;
    zoomImage.alt = image.alt;
    zoom.showModal();
  });
});
zoom.addEventListener('click', (e) => { if (e.target !== zoomImage) zoom.close(); });
