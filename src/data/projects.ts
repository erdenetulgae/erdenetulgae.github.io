export interface Project {
  title: string;
  note: string;
  tags: string[];
  /** Repo link, write-up link, or '#' as a placeholder. */
  link?: string;
  /** Path to an image in /public, e.g. '/images/screen.gif'. Leave '' for a placeholder. */
  image?: string;
  imageAlt?: string;
}

export const projects: Project[] = [
  {
    title: 'Sporulation, at scale',
    note: "Segmented mother cells and forespores across 96 deletion strains — Otsu for the easy calls, Omnipose where it got hard. Not perfect. Good enough to catch phenotypes the eye missed, and it saved hours of hand-labelling.",
    tags: ['Python', 'Omnipose', 'scikit-image', 'NumPy'],
    link: '#',
    image: '',
    imageAlt: 'Segmentation overlay of a mother cell and forespore',
  },
  {
    title: 'A microscope from a Raspberry Pi',
    note: 'A time-lapse imaging rig built from a Pi, a camera and 3D-printed parts. Cheap and a bit ugly, but it ran for [N] hours — which is what a bench scientist actually needs.',
    tags: ['Raspberry Pi', 'Python', 'CAD', '3D printing'],
    link: '#',
    image: '',
    imageAlt: 'The Raspberry Pi time-lapse microscope rig',
  },
  {
    title: 'Segmenting biofilms',
    note: 'A computer-vision pipeline that pulls biofilm out of the background, so coverage and shape become numbers instead of guesses.',
    tags: ['Python', 'OpenCV', 'deep learning'],
    link: '#',
    image: '',
    imageAlt: 'Biofilm segmentation overlay',
  },
  {
    title: 'A labelling kiosk',
    note: "A Pi kiosk that prints solution labels and logs every one to SQL. Nobody should be hand-writing labels at 6pm, or losing track of what's in which tube.",
    tags: ['Raspberry Pi', 'Python', 'SQL', 'IoT'],
    link: '#',
    image: '',
    imageAlt: 'The automated label-printing kiosk',
  },
];
