let started = false;
let instagram: Promise<void> | undefined;

// Instagram's script loads only once a record with a post is shown
function embedPosts(root: Element | null): void {
  if (!root?.querySelector(".instagram-media")) return;
  instagram ??= new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://www.instagram.com/embed.js";
    script.async = true;
    script.onload = () => resolve();
    document.head.append(script);
  });
  instagram.then(() => (window as { instgrm?: { Embeds: { process(): void } } }).instgrm?.Embeds.process());
}

export function initLog(): void {
  if (started) return;
  started = true;
  for (const entry of document.querySelectorAll<HTMLElement>(".entry:not([data-open])")) {
    entry.querySelector(".entry__record")?.setAttribute("hidden", "");
  }
  for (const entry of document.querySelectorAll<HTMLElement>(".entry[data-open]")) embedPosts(entry.querySelector(".entry__record"));

  document.addEventListener("click", (event) => {
    const row = (event.target as Element).closest<HTMLButtonElement>("button.entry__row");
    if (!row) return;
    const entry = row.closest<HTMLElement>(".entry");
    const log = row.closest<HTMLElement>("[data-log]");
    if (!entry || !log) return;
    const opening = !entry.hasAttribute("data-open");
    for (const other of log.querySelectorAll<HTMLElement>(".entry[data-open]")) {
      other.removeAttribute("data-open");
      other.querySelector(".entry__row")?.setAttribute("aria-expanded", "false");
      other.querySelector(".entry__record")?.setAttribute("hidden", "");
    }
    if (opening) {
      entry.setAttribute("data-open", "");
      row.setAttribute("aria-expanded", "true");
      entry.querySelector(".entry__record")?.removeAttribute("hidden");
      embedPosts(entry.querySelector(".entry__record"));
    }
  });

  const light = (id: string | undefined, on: boolean) => {
    if (!id) return;
    for (const face of document.querySelectorAll(`.face[data-person="${CSS.escape(id)}"]`)) face.classList.toggle("is-lit", on);
  };
  for (const type of ["pointerover", "focusin"] as const) {
    document.addEventListener(type, (event) => light((event.target as Element).closest<HTMLElement>(".person-link")?.dataset.person, true));
  }
  for (const type of ["pointerout", "focusout"] as const) {
    document.addEventListener(type, (event) => light((event.target as Element).closest<HTMLElement>(".person-link")?.dataset.person, false));
  }

  document.addEventListener("click", async (event) => {
    const button = (event.target as Element).closest<HTMLButtonElement>("[data-copy]");
    if (!button) return;
    const label = button.textContent;
    try {
      await navigator.clipboard.writeText(button.dataset.copy ?? "");
      button.textContent = "Copied";
    } catch {
      button.textContent = "Copy failed";
    }
    setTimeout(() => (button.textContent = label), 2000);
  });
  // a link to /schedule#<entry id> opens that row
  const linked = location.hash ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
  if (linked?.matches(".entry:not([data-open])")) linked.querySelector<HTMLButtonElement>("button.entry__row")?.click();
}
