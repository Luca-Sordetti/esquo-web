type Asset = { name: string; size: number; browser_download_url: string };
type GithubRelease = { tag_name: string; published_at: string; html_url: string; draft: boolean; prerelease: boolean; assets: Asset[] };

export type Download = { url: string; size: number };
export type Release = { version: string; date: string; notes: string; mac?: Download; windows?: Download };

export const releasesApi = "https://api.github.com/repos/Luca-Sordetti/esquo/releases?per_page=100";

export const parseReleases = (list: GithubRelease[]): Release[] =>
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
		});

export const formatDate = (date: string) => new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(new Date(date));
export const formatSize = (size: number) => `${(size / 1e6).toFixed(1)} MB`;
