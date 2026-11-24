// Public cover artwork from https://soundcloud.com/i_am_scared_of_pasmo
export type ReleasePlatform = 'soundcloud' | 'bandcamp';
export type ReleaseUrls = Partial<Record<ReleasePlatform, string>>;

export interface ReleaseCover {
	title: string;
	url: ReleaseUrls;
	artwork: string;
	artist: string;
	cover: string;
}

export const releasePlatforms = [
	'soundcloud',
	'bandcamp'
] as const satisfies readonly ReleasePlatform[];

export const releaseCovers: readonly ReleaseCover[] = [
	{
		title: 'CRUD EP',
		url: {
			bandcamp: 'https://pasmophobia.bandcamp.com/album/crud-ep-2',
			soundcloud: 'https://soundcloud.com/i_am_scared_of_pasmo/train-farm'
		},
		artwork: 'https://i1.sndcdn.com/artworks-R8Q3KPpGZpFK52gD-NdIyWg-t500x500.jpg',
		artist: 'pasmophobia',
		cover: '/images/releases/train-farm.jpg'
	},
	{
		title: 'dontthisgolike',
		url: { soundcloud: 'https://soundcloud.com/i_am_scared_of_pasmo/dontthisgolike' },
		artwork: 'https://i1.sndcdn.com/artworks-B9bdHgFwIxySwJeL-znGkdA-t500x500.jpg',
		artist: 'pasmophobia',
		cover: '/images/releases/dontthisgolike.jpg'
	},
	{
		title: 'Machine Orgasm',
		url: { soundcloud: 'https://soundcloud.com/i_am_scared_of_pasmo/machine_orgasm' },
		artwork: 'https://i1.sndcdn.com/artworks-lFTdd3hVQ5z6J5kp-g9NJVA-t500x500.png',
		artist: 'pasmophobia',
		cover: '/images/releases/machine_orgasm.jpg'
	},
	{
		title: 'SWEET POINT',
		url: { soundcloud: 'https://soundcloud.com/i_am_scared_of_pasmo/sweet-point' },
		artwork: 'https://i1.sndcdn.com/artworks-zoF8B6yZC1V9zCJg-tIjrdg-t500x500.png',
		artist: 'pasmophobia',
		cover: '/images/releases/sweet-point.jpg'
	},
	{
		title: 'Mulciber',
		url: { soundcloud: 'https://soundcloud.com/i_am_scared_of_pasmo/02-mulciber' },
		artwork: 'https://i1.sndcdn.com/artworks-vGduWkdmhlTgt5yS-rAcTRQ-t500x500.jpg',
		artist: 'pasmophobia',
		cover: '/images/releases/02-mulciber.jpg'
	},
	{
		title: 'microstructure',
		url: { soundcloud: 'https://soundcloud.com/i_am_scared_of_pasmo/microstructure' },
		artwork: 'https://i1.sndcdn.com/artworks-vbFnqUO0KpgtXXEG-EjYcVQ-t500x500.jpg',
		artist: 'pasmophobia',
		cover: '/images/releases/microstructure.jpg'
	},
	{
		title: 'Cloudflare Workers',
		url: { soundcloud: 'https://soundcloud.com/i_am_scared_of_pasmo/cloudflare-workers' },
		artwork: 'https://i1.sndcdn.com/artworks-LyziabfExmWcs2IJ-WXFQlw-t500x500.png',
		artist: 'pasmophobia',
		cover: '/images/releases/cloudflare-workers.jpg'
	},
	{
		title: 'paypay',
		url: { soundcloud: 'https://soundcloud.com/i_am_scared_of_pasmo/paypay' },
		artwork: 'https://i1.sndcdn.com/artworks-nPudfavuhVZKY0mt-3Qcmgw-t500x500.png',
		artist: 'pasmophobia',
		cover: '/images/releases/paypay.jpg'
	}
];
