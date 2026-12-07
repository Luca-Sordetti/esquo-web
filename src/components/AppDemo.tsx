import { useEffect, useRef, useState, type ReactNode } from "react";

type Theme = "light" | "dark";

const demoPath = import.meta.env.DEV ? "/demo/index.html" : "/demo";
const width = 1440;
const height = 900;

const options: { value: Theme; label: string; icon: ReactNode }[] = [
	{
		value: "light",
		label: "Light",
		icon: (
			<>
				<circle cx="12" cy="12" r="4" />
				<path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
			</>
		),
	},
	{ value: "dark", label: "Dark", icon: <path d="M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z" /> },
];

export default function AppDemo() {
	const [theme, setTheme] = useState<Theme>("light");
	const [initial] = useState(theme);
	const [scale, setScale] = useState(0);
	const [loaded, setLoaded] = useState(false);
	const [active, setActive] = useState(false);
	const box = useRef<HTMLDivElement>(null);
	const frame = useRef<HTMLIFrameElement>(null);

	useEffect(() => {
		const element = box.current;
		if (!element) return;
		const observer = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / width));
		observer.observe(element);
		return () => observer.disconnect();
	}, []);

	useEffect(() => {
		const ready = (event: MessageEvent<{ type?: string }>) => {
			if (event.source === frame.current?.contentWindow && event.data?.type === "esquo-demo-ready") setLoaded(true);
		};
		addEventListener("message", ready);
		return () => removeEventListener("message", ready);
	}, []);

	useEffect(() => {
		frame.current?.contentWindow?.postMessage({ type: "esquo-demo-theme", theme }, location.origin);
	}, [theme, loaded]);

	return (
		<>
			<div className="mb-4 flex justify-center">
				<div className="inline-flex rounded-full bg-hover p-1" aria-label="Demo theme" role="radiogroup">
					{options.map((option) => {
						const selected = option.value === theme;
						return (
							<button
								key={option.value}
								type="button"
								role="radio"
								aria-checked={selected}
								onClick={() => setTheme(option.value)}
								className={`inline-flex h-8 cursor-pointer items-center gap-2 rounded-full px-4 text-sm font-medium text-ink transition-colors duration-150 ease-out focus-visible:outline-2 focus-visible:outline-blue ${selected ? "bg-surface shadow-pop" : "hover:bg-surface/60"}`}
							>
								<svg
									className="size-4"
									aria-hidden="true"
									fill="none"
									stroke="currentColor"
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth="1.7"
									viewBox="0 0 24 24"
								>
									{option.icon}
								</svg>
								<span>{option.label}</span>
							</button>
						);
					})}
				</div>
			</div>
			<div
				ref={box}
				className={`motion-rise relative overflow-hidden rounded-window border border-line shadow-dialog ${theme === "dark" ? "bg-[#0d0d0f]" : "bg-white"}`}
				style={{ height: scale * height || undefined, aspectRatio: scale ? undefined : `${width} / ${height}` }}
				onPointerLeave={() => setActive(false)}
			>
				{scale > 0 && (
					<iframe
						ref={frame}
						className={`absolute top-0 left-0 origin-top-left border-0 transition-opacity duration-500 ease-out ${loaded ? "opacity-100" : "opacity-0"} ${active ? "" : "pointer-events-none"}`}
						style={{ width, height, transform: `scale(${scale})` }}
						src={`${demoPath}?theme=${initial}`}
						title="Esquo, running live: the agent chat, the canvas and the layers panel"
						loading="lazy"
						tabIndex={active ? 0 : -1}
						onLoad={() => setTimeout(() => setLoaded(true), 8000)}
					/>
				)}
				{!active && (
					<button
						type="button"
						className="group absolute inset-0 flex cursor-pointer items-end justify-center pb-6 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue"
						onClick={() => setActive(true)}
					>
						<span className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-surface opacity-0 shadow-pop transition-opacity duration-200 ease-out group-hover:opacity-100 group-focus-visible:opacity-100">
							Click to explore the app
						</span>
					</button>
				)}
			</div>
		</>
	);
}
