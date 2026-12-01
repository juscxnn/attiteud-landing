const cloudscape = document.querySelector(".cloudscape");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const shapes = [
  ["cloud-puff", "0 0 220 110"],
  ["cloud-long", "0 0 340 96"],
  ["cloud-tiny", "0 0 140 74"],
  ["cloud-wisp", "0 0 300 58"],
];

const RESPAWN_MIN = 8000;
const RESPAWN_MAX = 14000;

function scatter(rect) {
  const width = Math.max(rect.width, 90);
  const originX = rect.left + rect.width / 2;
  const originY = rect.top + rect.height / 2;
  const count = 5;

  for (let i = 0; i < count; i += 1) {
    const [id, viewBox] = shapes[Math.floor(Math.random() * shapes.length)];
    const fragment = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    fragment.setAttribute("viewBox", viewBox);
    fragment.setAttribute("aria-hidden", "true");
    fragment.classList.add("cloud-fragment");

    const use = document.createElementNS("http://www.w3.org/2000/svg", "use");
    use.setAttribute("href", `#${id}`);
    fragment.appendChild(use);

    const size = Math.max(28, width * (0.28 + Math.random() * 0.24));
    const dx = (Math.random() - 0.5) * width * 1.5;
    const dy = (Math.random() - 0.35) * (rect.height * 1.1 + 40);
    const rotation = (Math.random() - 0.5) * 26;

    fragment.style.left = `${originX + (Math.random() - 0.5) * rect.width * 0.5}px`;
    fragment.style.top = `${originY + (Math.random() - 0.5) * rect.height * 0.4}px`;
    fragment.style.setProperty("--size", `${size.toFixed(1)}px`);
    fragment.style.setProperty("--dx", `${dx.toFixed(1)}px`);
    fragment.style.setProperty("--dy", `${dy.toFixed(1)}px`);
    fragment.style.setProperty("--rot", `${rotation.toFixed(1)}deg`);
    fragment.style.setProperty("--end-scale", (0.85 + Math.random() * 0.4).toFixed(2));
    fragment.style.setProperty("--duration", `${2600 + Math.random() * 800}ms`);
    fragment.style.setProperty("--delay", `${Math.random() * 70}ms`);

    fragment.addEventListener("animationend", () => fragment.remove(), { once: true });
    cloudscape.appendChild(fragment);
  }
}

function popCloud(cloud) {
  if (
    reduceMotion.matches ||
    cloud.classList.contains("is-popping") ||
    cloud.classList.contains("is-gone")
  ) {
    return;
  }

  scatter(cloud.getBoundingClientRect());
  cloud.classList.add("is-popping");

  window.setTimeout(() => {
    cloud.classList.remove("is-popping");
    cloud.classList.add("is-gone");
  }, 300);

  window.setTimeout(
    () => cloud.classList.remove("is-gone"),
    RESPAWN_MIN + Math.random() * (RESPAWN_MAX - RESPAWN_MIN)
  );
}

cloudscape.addEventListener("click", (event) => {
  const cloud = event.target.closest(".cloud");

  if (cloud) {
    popCloud(cloud);
  }
});
