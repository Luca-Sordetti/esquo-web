const site = "https://esquo.app";
const repo = "https://github.com/Luca-Sordetti/esquo";

export const description =
	"A free desktop canvas where Claude Code, Codex, opencode or Gemini build and edit real HTML and Tailwind screens, live, on your machine.";

export const organization = {
	"@type": "Organization",
	"@id": `${site}/#organization`,
	name: "Esquo",
	url: site,
	logo: `${site}/apple-touch-icon.png`,
	sameAs: [repo],
};

export const website = {
	"@type": "WebSite",
	"@id": `${site}/#website`,
	name: "Esquo",
	url: site,
	publisher: { "@id": `${site}/#organization` },
};

export const application = {
	"@type": "SoftwareApplication",
	"@id": `${site}/#app`,
	name: "Esquo",
	description,
	url: site,
	image: `${site}/og.png`,
	applicationCategory: "DesignApplication",
	operatingSystem: "macOS, Windows",
	downloadUrl: "https://esquo.app/download",
	releaseNotes: `${repo}/releases`,
	license: "https://opensource.org/licenses/MIT",
	isAccessibleForFree: true,
	offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
	publisher: { "@id": `${site}/#organization` },
	featureList: [
		"Runs on the Claude Code, Codex, opencode or Gemini CLI you already use",
		"Agents write real HTML and Tailwind screens on a live canvas",
		"Several agents work in parallel on one canvas",
		"Checkpoint for every agent turn",
		"Export React, Vue or HTML with Tailwind",
		"Import Figma .fig files and copy frames back as SVG",
		"Real-time collaboration and shareable prototype links",
		"Projects stay on your machine as .esquo files",
	],
};
