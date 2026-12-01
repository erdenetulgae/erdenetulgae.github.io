export interface Project {
  title: string;
  note: string;
  tags: string[];
  /** Stage of the arc this project belongs to. */
  stage: string;
  /** One line under the stage label. */
  stageDek?: string;
  /** Repo link, write-up link, or '#' as a placeholder. */
  link?: string;
  /** Path to an image in /public. Leave '' for a placeholder. */
  image?: string;
  imageAlt?: string;
  /** Aspect ratio of the media frame, e.g. '4 / 5'. Defaults to 3 / 2. */
  aspect?: string;
  /** 'side' puts the media beside the text instead of above it. */
  layout?: string;
  /** Wide interlude image shown above this stage. */
  band?: string;
  bandAlt?: string;
}

export const projects: Project[] = [
  {
    title: 'Sporulation, at scale',
    note: "Automated high-throughput phenotyping of fluorescence microscopy. Mother cells and forespores segmented across 96 deletion strains with Omnipose. Not perfect, but it caught phenotypes the eye missed.",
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
    note: 'A prototype time-lapse imaging rig built from a Pi, a camera and 3D-printed parts that can run in a standard incubator and detect GFP.',
    tags: ['Raspberry Pi', 'Python', 'CAD', '3D printing'],
    stage: 'Hardware automation',
    link: '#',
    image: '/images/macroscope.webp',
    imageAlt:
      'The macroscope: a black line silhouette of the Raspberry Pi imaging rig above a photograph of a 12-well plate under blue light',
    aspect: '4 / 5',
    layout: 'side',
    band: '/images/band-plates.webp',
    bandAlt: 'A 24-well plate under blue light, with GFP-expressing colonies in the wells',
  },
  {
    title: 'A labelling kiosk',
    note: "A kiosk that prints solution labels and logs every one to SQL, for traceability and documentation.",
    tags: ['Raspberry Pi', 'Python', 'SQL', 'IoT'],
    stage: 'Bench workflow',
    stageDek: 'Removing a hand-written step.',
    link: '#',
    image: '/images/label-output.webp',
    imageAlt:
      'A printed solution label from the kiosk, showing a QR code with the name, concentration and date',
  },
];