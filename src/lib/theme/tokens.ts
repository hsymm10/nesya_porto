/**
 * Pop Art Creative Factory - Official UI Design Tokens for NESYA.DEV
 * Palette according to Master Task Specification:
 * - Electric Blue: #1261F3 (Hero, Contact, primary elements)
 * - Bright Yellow: #FFD928 (Navbar, About, Projects)
 * - Pop Pink:      #F36DAF (Skills, Achievements)
 * - Mint Green:    #43D9A0 (Education & Experience)
 * - Cream:         #FFF6E5 (Cards and content panels)
 * - Deep Navy:     #092E91 (Footer)
 * - Black:         #111111 (Borders and outlines)
 */

export const popArtTokens = {
	colors: {
		electricBlue: '#1261F3',
		brightYellow: '#FFD928',
		popPink: '#F36DAF',
		mintGreen: '#43D9A0',
		cream: '#FFF6E5',
		deepNavy: '#092E91',
		black: '#111111',
		white: '#FFFFFF',
		accentCyan: '#38BDF8',
		accentPurple: '#C084FC',
		accentOrange: '#FB923C'
	},
	borders: {
		standard: '2.5px solid #111111',
		thick: '3.5px solid #111111'
	},
	shadows: {
		sm: '2px 2px 0px #111111',
		pop: '3px 3px 0px #111111',
		popMd: '4px 4px 0px #111111',
		popLg: '6px 6px 0px #111111',
		popXl: '8px 8px 0px #111111',
		active: '1px 1px 0px #111111'
	},
	fonts: {
		display: '"Space Grotesk", system-ui, sans-serif',
		body: '"Inter", system-ui, sans-serif'
	},
	radius: {
		sm: '8px',
		md: '12px',
		lg: '16px',
		xl: '24px',
		pill: '9999px'
	}
} as const;

export type PopArtColor = keyof typeof popArtTokens.colors;

