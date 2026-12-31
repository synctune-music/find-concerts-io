/** True for the exported public site, which has a catalogue but no server. */
export const STATIC_SITE = process.env.NEXT_PUBLIC_STATIC_SITE === '1';

/** The picture shown when a link to the site is shared. */
export const SOCIAL_IMAGE = {
  path: '/social.png',
  width: 1200,
  height: 630,
  alt: 'Find Concerts: rock, metal, punk, and hardcore gigs in Amsterdam, Berlin, London, and Milan.',
};
