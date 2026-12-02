(function () {
  var reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  // Floating hover preview for the work index
  var preview = document.querySelector(".preview");
  var previewImg = document.querySelector(".preview-img");
  var targetX = 0;
  var targetY = 0;
  var x = 0;
  var y = 0;
  var raf = null;

  function frame() {
    x += (targetX - x) * 0.14;
    y += (targetY - y) * 0.14;
    preview.style.transform =
      "translate(" + (x - preview.offsetWidth / 2) + "px, " + (y - preview.offsetHeight / 2) + "px) scale(1)";
    if (Math.abs(targetX - x) > 0.5 || Math.abs(targetY - y) > 0.5) {
      raf = requestAnimationFrame(frame);
    } else {
      raf = null;
    }
  }

  if (preview && previewImg && finePointer && !reduceMotion) {
    document.querySelectorAll(".index-item").forEach(function (item) {
      item.addEventListener("mouseenter", function () {
        previewImg.src = item.getAttribute("data-thumb") || "";
        previewImg.alt = "";
        preview.classList.add("on");
      });
      item.addEventListener("mouseleave", function () {
        preview.classList.remove("on");
      });
    });
    window.addEventListener("mousemove", function (e) {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!raf) {
        x = targetX;
        y = targetY;
        preview.style.transform =
          "translate(" + (x - preview.offsetWidth / 2) + "px, " + (y - preview.offsetHeight / 2) + "px) scale(1)";
        raf = requestAnimationFrame(frame);
      }
    });
  } else if (preview) {
    preview.remove();
  }

  // Click-to-play showreel: swap the poster for the Vimeo iframe
  var reelFrame = document.querySelector(".reel-frame");
  if (reelFrame) {
    reelFrame.addEventListener("click", function () {
      var iframe = document.createElement("iframe");
      iframe.className = "reel-video";
      iframe.src =
        "https://player.vimeo.com/video/" +
        reelFrame.getAttribute("data-vimeo") +
        "?autoplay=1&playsinline=1";
      iframe.title = "Michael Leask showreel";
      iframe.allow = "autoplay; fullscreen; encrypted-media";
      iframe.allowFullscreen = true;
      iframe.style.position = "static";
      iframe.style.aspectRatio = "16 / 9";
      reelFrame.replaceWith(iframe);
    });
  }
})();
