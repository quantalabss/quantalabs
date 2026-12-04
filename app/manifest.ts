import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'QuantaLabs',
    short_name: 'QuantaLabs',
    description:
      'QuantaLabs Private Limited builds post-quantum security software (QuantaCipher) and fault-tolerant quantum compilation tooling (QSynx).',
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
