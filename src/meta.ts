export const meta = {
  type: 'SoftwareApplication',
  name: 'Quarkdown',
  description:
    'Quarkdown is a modern, open-source, Markdown-based typesetting system ' +
    'for creating papers, presentations, knowledge bases and static websites. ',
  author: 'Giorgio Garofalo',
  themeColor: '#061111',
  appCategory: 'DeveloperApplication',
  appOS: 'Cross-platform',
  license: 'https://opensource.org/licenses/GPL-3.0',
} as const;

/** Social preview images, as paths of files in `public`. */
export const ogImages = {
  quarkdown: '/og-image.jpg',
  studio: '/og-image-studio.jpg',
} as const;
