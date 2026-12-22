import { getCollection } from 'astro:content';
import { SITE } from '../site';

/** Published posts, newest first. Drafts show only in `npm run dev`. */
export async function getPosts() {
	const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
	return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** Talks, newest first. */
export async function getTalks() {
	const talks = await getCollection('talks');
	return talks.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getProjects() {
	const projects = await getCollection('projects');
	return projects.sort((a, b) => a.data.order - b.data.order);
}

export interface Video {
	title: string;
	url: string;
	published: Date;
}

async function fetchRssVideos(limit: number): Promise<Video[]> {
	if (!SITE.youtubeChannelId) return [];
	try {
		const res = await fetch(
			`https://www.youtube.com/feeds/videos.xml?channel_id=${encodeURIComponent(SITE.youtubeChannelId)}`,
		);
		if (!res.ok) return [];
		const xml = await res.text();
		const entries = xml.split('<entry>').slice(1, limit + 1);
		const pick = (s: string, re: RegExp) => s.match(re)?.[1] ?? '';
		return entries.map((e) => ({
			title: decode(pick(e, /<title>([\s\S]*?)<\/title>/)),
			url: pick(e, /<link rel="alternate" href="([^"]+)"/),
			published: new Date(pick(e, /<published>([^<]+)<\/published>/)),
		}));
	} catch {
		return [];
	}
}

/**
 * Merged list of latest videos: auto-fetched from your channel's RSS feed plus
 * any manually curated entries in src/data/videos.yaml. Sorted by date, deduped by URL.
 */
export async function getLatestVideos(limit = 4): Promise<Video[]> {
	const [rss, curated] = await Promise.all([fetchRssVideos(limit), getCollection('videos')]);
	const curatedVideos: Video[] = curated.map((e) => ({
		title: e.data.title,
		url: e.data.url,
		published: e.data.date,
	}));
	const seen = new Set<string>();
	const merged: Video[] = [];
	for (const v of [...rss, ...curatedVideos]) {
		if (!seen.has(v.url)) {
			seen.add(v.url);
			merged.push(v);
		}
	}
	return merged.sort((a, b) => b.published.valueOf() - a.published.valueOf()).slice(0, limit);
}

/** Guest appearances on other channels, newest first. */
export async function getAppearances() {
	const entries = await getCollection('appearances');
	return entries.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

function decode(s: string) {
	return s
		.replace(/&quot;/g, '"')
		.replace(/&#39;/g, "'")
		.replace(/&lt;/g, '<')
		.replace(/&gt;/g, '>')
		.replace(/&amp;/g, '&');
}
