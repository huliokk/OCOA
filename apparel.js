const gallery = document.getElementById('apparelGallery');
const viewer = document.getElementById('apparelViewer');
const viewerImage = document.getElementById('apparelViewerImage');
const viewerTitle = document.getElementById('apparelViewerTitle');
const closeButton = document.getElementById('apparelViewerClose');
const languageButton = document.getElementById('apparelLangToggle');
const photoCount = 50;

function photoDescription(number) {
    return document.body.classList.contains('lang-zh')
        ? `演出照片 ${number}`
        : `Performance photo ${number}`;
}

for (let number = 1; number <= photoCount; number++) {
    const url = `assets/apparel-${String(number).padStart(2, '0')}.jpg`;
    const button = document.createElement('button');
    const image = document.createElement('img');
    button.type = 'button';
    button.dataset.photo = number;
    image.src = url;
    image.alt = photoDescription(number);
    image.loading = 'lazy';
    button.appendChild(image);
    button.addEventListener('click', () => {
        viewerImage.src = url;
        viewerImage.alt = photoDescription(number);
        viewerTitle.textContent = `${photoDescription(number)} (${number} / ${photoCount})`;
        viewer.showModal();
        closeButton.focus();
    });
    gallery.appendChild(button);
}

closeButton.addEventListener('click', () => viewer.close());
viewer.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
        event.preventDefault();
        viewer.close();
    }
});

languageButton.addEventListener('click', () => {
    const isEn = document.body.classList.contains('lang-en');
    const lang = isEn ? 'zh' : 'en';
    document.body.classList.replace(isEn ? 'lang-en' : 'lang-zh', `lang-${lang}`);
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    localStorage.setItem('ocoa-lang', lang);
    gallery.querySelectorAll('button').forEach(button => {
        button.querySelector('img').alt = photoDescription(button.dataset.photo);
    });
});
