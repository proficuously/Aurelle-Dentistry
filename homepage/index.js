const textElements = document.querySelectorAll(".reveal-text");

textElements.forEach((element) => {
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

      const span = document.createElement("span");
      span.className = "letter";
      span.textContent = character;
      span.style.transitionDelay = `${index * 0.025}s`;
      fragment.appendChild(span);
    });

    node.parentNode.replaceChild(fragment, node);
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  },
  {
    threshold: 0.15,
    rootMargin: "0px 0px -8% 0px"
  }
);

document.querySelectorAll(".reveal-text, .image-reveal").forEach((element) => {
  observer.observe(element);
});

const specialties = document.querySelector(".specialties");
const images = document.querySelectorAll(".specialty-image");

function moveImages() {
  if (!specialties) return;

  const rect = specialties.getBoundingClientRect();
  const viewportHeight = window.innerHeight;

  const sectionProgress = Math.max(
    0,
    Math.min(
      1,
      (viewportHeight - rect.top) / (viewportHeight + rect.height)
    )
  );

  images.forEach((image, index) => {
    const movement = sectionProgress * -120;
    const individualOffset = index * -18;

    image.style.transform =
      `translate3d(0, ${movement + individualOffset}px, 0)`;
  });
}

window.addEventListener("scroll", moveImages, { passive: true });
window.addEventListener("resize", moveImages);

moveImages();