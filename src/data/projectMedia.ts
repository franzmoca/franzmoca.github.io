import rhadapay from '../assets/portfolio/rhada.jpg';
import snafu from '../assets/portfolio/snafu.PNG';

const projectMedia = {
  rhadapay: {
    image: rhadapay,
    alt: 'Presentation slide for RhadaPay.',
  },
  'snafu-collective': {
    image: snafu,
    alt: 'Screenshot of the Snafu Collective marketplace.',
  },
} as const;

export function getProjectMedia(slug: string) {
  return projectMedia[slug as keyof typeof projectMedia];
}
