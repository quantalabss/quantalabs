import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'QuantaLabs',
    short_name: 'QuantaLabs',
    description:
      'QuantaLabs Private Limited is a Quantum & AI Lab building QuantaCipher for AI-assisted post-quantum cryptography migration, CBOM discovery, monitoring, and compliance.',
    start_url: '/',
    display: 'standalone',
    background_color: '#FAF9F5',
    theme_color: '#141413',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
