(function () {
  // Click a tile to play that video inline
  document.querySelectorAll(".tile").forEach(function (tile) {
    tile.addEventListener("click", function (e) {
      e.preventDefault();
      if (tile.classList.contains("tile--playing")) {
        return;
      }
      var img = tile.querySelector("img");
      var iframe = document.createElement("iframe");
      iframe.className = "tile-video";
      iframe.src =
        "https://player.vimeo.com/video/" +
        tile.getAttribute("data-vimeo") +
        "?autoplay=1&muted=1&loop=1&playsinline=1&title=0&byline=0&portrait=0";
      iframe.title = tile.querySelector(".tile-title").textContent;
      iframe.allow = "autoplay; fullscreen; encrypted-media";
      iframe.allowFullscreen = true;
      tile.classList.add("tile--playing");
      if (img) {
        img.replaceWith(iframe);
      } else {
        tile.prepend(iframe);
      }
      var overlay = tile.querySelector(".tile-overlay");
      if (overlay) {
        overlay.remove();
      }
    });
  });
})();

(function () {
  const track = document.querySelector('.marquee div');
  if (!track) return;
  const unit = track.querySelector('.marquee-group').outerHTML;
  const fill = () => {
    const group = document.createElement('span');
    group.className = 'marquee-group';
    group.innerHTML = unit;
    track.textContent = '';
    track.append(group);
    const copies = Math.max(1, Math.ceil(window.innerWidth / group.offsetWidth));
    if (copies > 1) group.innerHTML = unit.repeat(copies);
    const clone = group.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    track.append(clone);
  };
  fill();
  window.addEventListener('resize', fill);
})();
