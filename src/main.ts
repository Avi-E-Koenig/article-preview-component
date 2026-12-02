const share = document.querySelector<HTMLElement>(".share");
const shareButton = share?.querySelector<HTMLButtonElement>(".share__button");

if (share && shareButton) {
  const isOpen = () => share.classList.contains("is-open");

  const setOpen = (open: boolean) => {
    share.classList.toggle("is-open", open);
    shareButton.setAttribute("aria-expanded", String(open));
  };

  shareButton.addEventListener("click", () => setOpen(!isOpen()));

  document.addEventListener("click", (event) => {
    if (event.target instanceof Node && !share.contains(event.target)) {
      setOpen(false);
    }
  });

  // Leaving with the keyboard closes it too, so focus never ends up behind the toast
  share.addEventListener("focusout", (event) => {
    if (
      event.relatedTarget instanceof Node &&
      !share.contains(event.relatedTarget)
    ) {
      setOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isOpen()) {
      setOpen(false);
      shareButton.focus();
    }
  });
}
