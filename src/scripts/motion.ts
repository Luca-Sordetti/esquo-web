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

	const grab = () => {
		for (const cursor of document.querySelectorAll<HTMLElement>("[data-grab]")) {
			const point = document.querySelector<HTMLElement>(`[data-grab-point="${cursor.dataset.grab}"]`);
			const frame = point?.closest<HTMLElement>(".motion-drag");
			const tip = cursor.querySelector("svg");
			if (!point || !frame || !tip || point.getClientRects().length === 0 || tip.getClientRects().length === 0) {
				cursor.style.removeProperty("--gx");
				cursor.style.removeProperty("--gy");
				continue;
			}
			const animations = [...cursor.getAnimations(), ...frame.getAnimations()].filter(
				(animation): animation is CSSAnimation => animation instanceof CSSAnimation && ["cursor", "drag"].includes(animation.animationName),
			);
			const times = animations.map((animation) => animation.currentTime);
			for (const animation of animations) animation.currentTime = 11400 + Number(animation.effect?.getTiming().delay ?? 0);
			const target = point.getBoundingClientRect();
			const from = tip.getBoundingClientRect();
			const x = target.left + target.width * Number(point.dataset.grabX ?? 0.5) - (from.left + from.width * 0.2);
			const y = target.top + target.height * Number(point.dataset.grabY ?? 0.5) - (from.top + from.height * 0.15);
			animations.forEach((animation, index) => (animation.currentTime = times[index]));
			const gx = parseFloat(getComputedStyle(cursor).getPropertyValue("--gx")) || 0;
			const gy = parseFloat(getComputedStyle(cursor).getPropertyValue("--gy")) || 0;
			cursor.style.setProperty("--gx", `${gx + x}px`);
			cursor.style.setProperty("--gy", `${gy + y}px`);
		}
	};

	document.fonts.ready.then(grab);
	addEventListener("resize", grab);

	const paths = [...document.querySelectorAll<SVGPathElement>("[data-draw]")].map((path) => {
		const length = path.getTotalLength();
		const samples = Array.from({ length: 241 }, (_, index) => path.getPointAtLength((length * index) / 240).y);
		return { path, samples, progress: 0, target: 0 };
	});
	let frame = 0;

	const step = () => {
		frame = 0;
		for (const line of paths) {
			line.progress += (line.target - line.progress) * 0.08;
			if (Math.abs(line.target - line.progress) < 0.001) line.progress = line.target;
			line.path.style.strokeDashoffset = `${1 - line.progress}`;
			if (line.progress !== line.target) frame ||= requestAnimationFrame(step);
		}
	};

	const draw = () => {
		for (const line of paths) {
			const box = line.path.closest("svg")?.getBoundingClientRect();
			if (!box || box.height === 0) continue;
			const target = ((innerHeight * 0.55 - box.top) / box.height) * 100;
			const index = line.samples.findIndex((y) => y >= target);
			line.target = index === -1 ? 1 : index / (line.samples.length - 1);
		}
		frame ||= requestAnimationFrame(step);
	};

	if (paths.length > 0) {
		draw();
		addEventListener("scroll", draw, { passive: true });
		addEventListener("resize", draw);
	}

	const running = new WeakMap<HTMLElement, Animation>();

	const animate = (details: HTMLDetailsElement, open: boolean) => {
		const content = details.querySelector("summary")?.nextElementSibling;
		if (!(content instanceof HTMLElement)) return;
		const from = details.open ? content.getBoundingClientRect().height : 0;
		running.get(content)?.cancel();
		if (open) {
			details.open = true;
			delete details.dataset.closing;
		} else {
			details.dataset.closing = "";
		}
		const to = open ? content.scrollHeight : 0;
		const padding = getComputedStyle(content).paddingBottom;
		content.style.overflow = "hidden";
		const animation = content.animate(
			[
				{ height: `${from}px`, paddingBottom: open ? "0px" : padding },
				{ height: `${to}px`, paddingBottom: open ? padding : "0px" },
			],
			{ duration: 300, easing: "cubic-bezier(0.4, 0, 0.2, 1)" },
		);
		running.set(content, animation);
		animation.onfinish = () => {
			running.delete(content);
			content.style.removeProperty("overflow");
			if (open) return;
			details.open = false;
			delete details.dataset.closing;
		};
	};

	for (const details of document.querySelectorAll<HTMLDetailsElement>("main details")) {
		const group = details.getAttribute("name");
		details.removeAttribute("name");
		if (group) details.dataset.group = group;
		details.querySelector("summary")?.addEventListener("click", (event) => {
			event.preventDefault();
			if (details.open && details.dataset.closing === undefined) return animate(details, false);
			if (group) {
				for (const other of document.querySelectorAll<HTMLDetailsElement>(`details[data-group="${group}"][open]`)) {
					if (other !== details && other.dataset.closing === undefined) animate(other, false);
				}
			}
			animate(details, true);
		});
	}
}
