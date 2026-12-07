import { parseReleases, releasesApi, type Release } from "./github";

export const repo = "https://github.com/Luca-Sordetti/esquo";

const token = process.env.GITHUB_TOKEN;
export const releases: Release[] = await fetch(releasesApi, {
	headers: { Accept: "application/vnd.github+json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
})
	.then((response) => (response.ok ? response.json() : []))
	.then(parseReleases)
	.catch(() => []);

export const latest = releases[0];
