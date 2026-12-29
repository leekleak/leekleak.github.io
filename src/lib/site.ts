export const SITE = {
  title: "tintotint's site",
  description: "tintotint's personal website to document their antics",
};

export const SECTIONS: Record<string, string> = {
  games: 'Games',
  programming: 'Programming',
  'whacky-corner': 'Whacky Corner',
};

export const NAV = [
  { label: 'blogs', href: '/feed/' },
  { label: 'projects', href: '/non-blog/projects/' },
  { label: 'photos', href: '/photography/' },
];

export const SOCIALS = [
  { label: 'github', href: 'https://github.com/leekleak' },
  { label: 'itch.io', href: 'https://tintotint.itch.io/' },
  { label: 'bluesky', href: 'https://bsky.app/profile/tintotint.bsky.social' },
  { label: 'letterboxd', href: 'https://letterboxd.com/leekleak/' },
  { label: 'anilist', href: 'https://anilist.co/user/leekleak/' },
  {
    label: 'monero',
    href: 'monero:45nPbxgtTsnS9xs5FJjBF14Zxn9BX6D1EHpAYjXJwAML8Q7ApksLTxgVL2njuGFxQ4L2djr3UkXjX6pAZTkXtuNe19iH52D',
  },
  { label: 'email', href: 'mailto:leekleak@proton.me' },
  { label: 'rss', href: '/index.xml' },
];
