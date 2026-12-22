// Everything personal about the site lives here, so it's one place to edit.
export const SITE = {
	name: 'Les Jackson',
	handle: 'binarythistle',
	title: 'Les Jackson · binarythistle',
	description:
		'Developer, author and educator. YouTube tutorials, The API Book, courses and talks.',
	tagline: 'developer · author · educator',
	bio: 'I make YouTube tutorials, write The API Book .NET and run courses for developers.',
	// Drop your CV into public/cv.pdf, then set this to '/cv.pdf' to show the link.
	cv: '' as string,
	// Set YOUTUBE_CHANNEL_ID (the "UC…" id) as an environment variable to list
	// your latest uploads on the home page. Leave it unset to hide that section.
	youtubeChannelId: import.meta.env.YOUTUBE_CHANNEL_ID as string | undefined,
};

export const LINKS = [
	{ key: 'github', label: 'github.com/binarythistle', href: 'https://github.com/binarythistle' },
	{ key: 'youtube', label: 'youtube.com/binarythistle', href: 'https://www.youtube.com/binarythistle' },
	{ key: 'linkedin', label: 'linkedin.com/in/binarythistle', href: 'https://www.linkedin.com/in/binarythistle/' },
	{ key: 'courses', label: 'lesjackson.net', href: 'https://lesjackson.net' },
	{ key: 'book', label: 'apibook.net', href: 'https://apibook.net' },
];

export const NAV = [
	{ label: './projects', href: '/projects' },
	{ label: './talks', href: '/talks' },
	{ label: './blog', href: '/blog' },
	...(SITE.cv ? [{ label: './cv.pdf', href: SITE.cv }] : []),
];
