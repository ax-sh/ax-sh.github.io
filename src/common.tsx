export interface ProjectProps {
  name: string;
  link: string;
  image: string | null;
  external?: boolean;
}

export const PROJECTS: ProjectProps[] = [
  {
    name: 'Innicement',
    link: 'https://ax-sh.github.io/innicement/',
    image: 'projects/innicement.png',
  },
  {
    name: 'Xenovrs',
    link: 'https://ax-sh.github.io/xenovrs-demo/',
    // link: 'https://statuesque-semolina-a1b399.netlify.app/',
    image: 'projects/xenovrs.png',
  },
  {
    name: 'Works',
    link: 'https://bit.ly/4418VWz',
    // link: 'https://ax-sh.notion.site/Projects-b61ea900922b48dfb4bb805606d7a37a',
    image: null,
    external: true,
  },
];
