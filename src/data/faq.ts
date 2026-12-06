export interface FaqItem {
	question: string;
	answer: string;
}

const code = "rounded-sm bg-hover px-1.5 py-0.5 font-mono text-sm text-ink";
const link =
	"group inline-flex min-h-6 items-center gap-1 py-1 font-medium text-selected-ink underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-blue";

export const homeFaq: FaqItem[] = [
	{ question: "Is it free?", answer: "Yes. Esquo is open source under the MIT license, with no paid tier and no account to create." },
	{
		question: "Do I need an API key?",
		answer: "No. It runs on the Claude Code, Codex, opencode or Gemini CLI you already have installed and signed in. Image generation uses Codex or your own OpenAI key.",
	},
	{
		question: "Where are my projects saved?",
		answer: `On your machine, as .esquo files in <code class="${code}">~/Documents/Esquo</code> by default. Nothing is uploaded unless you publish a share link.`,
	},
	{
		question: "Which platforms does it run on?",
		answer: "macOS on Apple Silicon and Windows. The Windows build isn't signed yet, so SmartScreen warns on the first install. Both update themselves.",
	},
	{ question: "Can I get code out?", answer: "Yes. Copy or export React, Vue or HTML with Tailwind." },
	{
		question: "Does it work with Figma?",
		answer: "Both ways. Import a .fig file to get its pages and frames, and copy any frame as SVG to paste editable layers back into Figma.",
	},
	{
		question: "Can I work with others?",
		answer: "Yes. Invite collaborators with a code to edit the same project in real time, or publish a public link with a clickable prototype.",
	},
	{
		question: "How is it different from other AI design tools?",
		answer: `Most AI design tools are hosted, need an account and meter agent use on paid plans. Esquo is free and open source, keeps your files on your machine and runs on the CLI you already use. <a class="${link}" href="/compare">See the comparison</a>.`,
	},
];

export const compareFaq: FaqItem[] = [
	{
		question: "Can I still use my current design tool?",
		answer: "Yes. Import a Figma .fig file to start from your existing work, and copy any frame back as SVG when you want to continue there.",
	},
	{
		question: "What do I need to start?",
		answer: "The app, and one coding CLI you're already signed in to: Claude Code, Codex, opencode or Gemini. No account or API key for Esquo itself.",
	},
	{
		question: "Is it really free?",
		answer: "Yes. It's MIT licensed with no paid tier. The agent runs on your own CLI subscription, so model usage is billed there, not by us.",
	},
];

export const faqSchema = (items: FaqItem[]) => ({
	"@type": "FAQPage",
	mainEntity: items.map((item) => ({
		"@type": "Question",
		name: item.question,
		acceptedAnswer: { "@type": "Answer", text: item.answer.replace(/<[^>]+>/g, "") },
	})),
});
