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

/**
 * Latest uploads from the channel's public RSS feed, fetched once at build time.
 * Returns [] if no channel id is set or the feed can't be reached, so a
 * YouTube hiccup never breaks a deploy.
 */
export async function getLatestVideos(limit = 4): Promise<Video[]> {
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

function decode(s: string) {
	return s
		.replace(/&quot;/g, '"')
		.replace(/&#39;/g, "'")
		.replace(/&lt;/g, '<')
		.replace(/&gt;/g, '>')
		.replace(/&amp;/g, '&');
}
