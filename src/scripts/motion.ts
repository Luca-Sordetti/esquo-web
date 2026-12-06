const root = document.documentElement;

if (root.classList.contains("motion")) {
	const selector = "main section :is(p:has(+ h2), h2, h2 ~ p, h3, .grid > *, ul > li, details, [role='img'])";
	const targets: HTMLElement[] = [];

	for (const element of document.querySelectorAll<HTMLElement>(selector)) {
		if (element.closest("[data-no-reveal]") || element.parentElement?.closest("[data-reveal]")) continue;
		if (element.getBoundingClientRect().top < innerHeight) continue;
		const index = targets.filter((target) => target.parentElement === element.parentElement).length;
		element.style.setProperty("--delay", `${Math.min(index, 6) * 70}ms`);
		element.dataset.reveal = "";
		targets.push(element);
	}

	const observer = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (!entry.isIntersecting) continue;
				const element = entry.target as HTMLElement;
				observer.unobserve(element);
				element.classList.add("revealed");
				const settle = (event: TransitionEvent) => {
					if (event.target !== element || event.propertyName !== "transform") return;
					element.removeEventListener("transitionend", settle);
					element.removeAttribute("data-reveal");
					element.classList.remove("revealed");
					element.style.removeProperty("--delay");
				};
				element.addEventListener("transitionend", settle);
			}
		},
		{ rootMargin: "0px 0px -10% 0px" },
	);

	for (const target of targets) observer.observe(target);
}
