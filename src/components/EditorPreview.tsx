import { useState, type ReactNode } from "react";

type Theme = "light" | "dark";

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

export default function EditorPreview({ children }: { children: ReactNode }) {
	const [theme, setTheme] = useState<Theme>("light");

	return (
		<>
			<div className="mb-4 flex justify-center">
				<div className="inline-flex rounded-full bg-hover p-1" aria-label="Editor preview theme" role="radiogroup">
					{options.map((option) => {
						const active = option.value === theme;
						return (
							<button
								key={option.value}
								type="button"
								role="radio"
								aria-checked={active}
								onClick={() => setTheme(option.value)}
								className={`inline-flex h-8 cursor-pointer items-center gap-2 rounded-full px-4 text-sm font-medium text-ink transition-colors duration-150 ease-out focus-visible:outline-2 focus-visible:outline-blue ${active ? "bg-surface shadow-pop" : "hover:bg-surface/60"}`}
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
			<div className={theme}>{children}</div>
		</>
	);
}
