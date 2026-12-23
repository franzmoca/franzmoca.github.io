interface EarlierProject {
  title: string;
  year: number;
  description: string;
  links: { label: string; url: string }[];
}

// Hobby and university projects that no longer have a page of their own.
export const earlierProjects: EarlierProject[] = [
  {
    title: 'dSignThis!',
    year: 2019,
    description: 'Petition dApp on Ethereum and IPFS, my final project for the ConsenSys Academy bootcamp.',
    links: [
      { label: 'GitHub', url: 'https://github.com/franzmoca/ConsensysBootcamp-FinalProject' },
      { label: 'Certificate', url: '/documents/bc.pdf' },
    ],
  },
  {
    title: 'Scalable Hashtag Recommender',
    year: 2018,
    description: 'Suggests hashtags for an image using CNN features and clustering, on Spark and AWS EMR.',
    links: [
      { label: 'GitHub', url: 'https://github.com/Rhuax/Scalable-Hashtag-Recommender-System' },
      { label: 'Later version', url: 'https://github.com/franzmoca/HashtagRecommenderAIVersion' },
    ],
  },
  {
    title: 'Human2Simpson',
    year: 2018,
    description: 'CycleGAN model that turns portraits into Simpsons-style characters and back.',
    links: [],
  },
];
