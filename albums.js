// GitHub Pages builds the album list from images/<slug>/index.html.
(async function () {
  const root = document.querySelector('#albums');
  const template = root.querySelector('.album');
  const seen = new Set([template.querySelector('a').href]);
  const paths = await (await fetch('/infographics.json')).json();
  for (const path of paths) {
    if (!path || !/^\/images\/[^/]+\/(index\.html)?$/.test(path)) continue;
    const url = new URL(path.replace(/index\.html$/, ''), location.href);
    if (seen.has(url.href)) continue;
    seen.add(url.href);
    try {
      const response = await fetch(url);
      if (!response.ok) continue;
      const doc = new DOMParser().parseFromString(await response.text(), 'text/html');
      const photos = Array.from(doc.images).filter(img => img.getAttribute('src'));
      if (!photos.length) continue;
      const album = template.cloneNode(true);
      const title = doc.title.split('|')[0].trim() || photos[0].alt || 'HR infoqrafikası';
      album.querySelector('h3').textContent = title;
      album.querySelector('small').textContent = photos.length + ' slayd';
      album.querySelectorAll('a').forEach(a => a.href = url.href);
      album.querySelector('.sheets').setAttribute('aria-label', title);
      album.querySelectorAll('img').forEach((img, i) => {
        if (!photos[i]) return img.remove();
        img.src = new URL(photos[i].getAttribute('src'), url).href;
      });
      root.prepend(album);
    } catch (err) { console.warn('Album açılmadı', path); }
  }
})().catch(err => console.warn('İnfoqrafika siyahısı açılmadı', err));
