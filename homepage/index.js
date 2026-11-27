const revealTextElements = document.querySelectorAll(".reveal-text");
const imageRevealElements = document.querySelectorAll(".image-reveal");

function splitTextIntoLetters(element) {
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  const textNodes = [];

  while (walker.nextNode()) {
    textNodes.push(walker.currentNode);
  }

  textNodes.forEach((node) => {
    const text = node.textContent;
    const fragment = document.createDocumentFragment();

    [...text].forEach((character, index) => {
      if (character === " ") {
        fragment.appendChild(document.createTextNode(" "));
        return;
      }

      const letter = document.createElement("span");
      letter.className = "letter";
      letter.textContent = character;
      letter.style.transitionDelay = (index * 0.018) + "s";
      fragment.appendChild(letter);
    });

    node.parentNode.replaceChild(fragment, node);
  });
}

revealTextElements.forEach(splitTextIntoLetters);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    });
  },
  {
    threshold: 0.14,
    rootMargin: "0px 0px -10% 0px"
  }
);

[...revealTextElements, ...imageRevealElements].forEach((element) => {
  revealObserver.observe(element);
});

const parallaxImages = document.querySelectorAll(".specialty-image img");
let ticking = false;

function updateParallax() {
  const viewportCenter = window.innerHeight * 0.52;

  parallaxImages.forEach((image) => {
    const frame = image.closest(".specialty-image");
    if (!frame) return;

    const rect = frame.getBoundingClientRect();
    const distance = rect.top + rect.height * 0.5 - viewportCenter;
    const offset = Math.max(-24, Math.min(24, -distance * 0.055));

    image.style.setProperty("--parallax-y", offset + "px");
  });

  ticking = false;
}

function requestParallaxUpdate() {
  if (ticking) return;
  ticking = true;
  window.requestAnimationFrame(updateParallax);
}

window.addEventListener("scroll", requestParallaxUpdate, { passive: true });
window.addEventListener("resize", requestParallaxUpdate);
requestParallaxUpdate();