export const repo = "https://github.com/Luca-Sordetti/esquo";

type Asset = { name: string; size: number; browser_download_url: string };
type GithubRelease = { tag_name: string; published_at: string; html_url: string; draft: boolean; prerelease: boolean; assets: Asset[] };

export type Download = { url: string; size: number };
export type Release = { version: string; date: string; notes: string; mac?: Download; windows?: Download };

const token = process.env.GITHUB_TOKEN;
export const releases: Release[] = await fetch("https://api.github.com/repos/Luca-Sordetti/esquo/releases?per_page=100", {
	headers: { Accept: "application/vnd.github+json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
})
	.then((response) => (response.ok ? (response.json() as Promise<GithubRelease[]>) : []))
	.catch(() => [] as GithubRelease[])
	.then((list) =>
		list
			.filter((release) => !release.draft && !release.prerelease)
			.map((release) => {
				const find = (suffix: string) => {
					const asset = release.assets.find((item) => item.name.endsWith(suffix));
					if (!asset) return undefined;
					return { url: asset.browser_download_url, size: asset.size };
				};
				return {
					version: release.tag_name.replace(/^v/, ""),
					date: release.published_at,
					notes: release.html_url,
					mac: find("_aarch64.dmg"),
					windows: find("_x64-setup.exe"),
				};
			}),
	);

export const latest = releases[0];
