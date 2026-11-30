export interface Project {
  title: string;
  note: string;
  tags: string[];
  /** Stage of the arc this project belongs to. */
  stage: string;
  /** One line under the stage label. */
  stageDek: string;
  /** Repo link, write-up link, or '#' as a placeholder. */
  link?: string;
  /** Path to an image in /public. Leave '' for a placeholder. */
  image?: string;
  imageAlt?: string;
  /** Aspect ratio of the media frame, e.g. '4 / 5'. Defaults to 3 / 2. */
  aspect?: string;
  /** Wide interlude image shown above this stage. */
  band?: string;
  bandAlt?: string;
}

export const projects: Project[] = [
  {
    title: 'Sporulation, at scale',
    note: "Segmented mother cells and forespores across 96 deletion strains — Otsu for the easy calls, Omnipose where it got hard. Not perfect. Good enough to catch phenotypes the eye missed, and it saved hours of hand-labelling.",
    tags: ['Python', 'Omnipose', 'scikit-image', 'NumPy'],
    stage: 'Software automation',
    stageDek: 'Making images countable.',
    link: '#',
    image: '/images/segmentation-overlay.webp',
    imageAlt:
      'Segmentation overlay of B. subtilis mother cells and forespores, with major and minor axes measured',
  },
  {
    title: 'A microscope from a Raspberry Pi',
    note: 'A time-lapse imaging rig built from a Pi, a camera and 3D-printed parts. Cheap and a bit ugly, but built to run unattended, which is what a bench scientist actually needs.',
    tags: ['Raspberry Pi', 'Python', 'CAD', '3D printing'],
    stage: 'Hardware automation',
    stageDek: 'Building the rig that takes them.',
    link: '#',
    image: '/images/macroscope.webp',
    imageAlt:
      'The macroscope: a black line silhouette of the Raspberry Pi imaging rig above a photograph of a 12-well plate under blue light',
    aspect: '4 / 5',
    band: '/images/band-plates.webp',
    bandAlt: 'A 24-well plate under blue light, with GFP-expressing colonies in the wells',
  },
  {
    title: 'A labelling kiosk',
    note: "A Pi kiosk that prints solution labels and logs every one to SQL. Nobody should be hand-writing labels at 6pm, or losing track of what's in which tube.",
    tags: ['Raspberry Pi', 'Python', 'SQL', 'IoT'],
    stage: 'Bench workflow',
    stageDek: 'Removing a hand-written step.',
    link: '#',
    image: '/images/label-output.webp',
    imageAlt:
      'A printed solution label from the kiosk, showing a QR code with the name, concentration and date',
  },
];