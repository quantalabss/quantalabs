import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'QuantaLabs',
    short_name: 'QuantaLabs',
    description:
      'QuantaLabs is a Quantum & AI Lab headquartered in Coimbatore, India. We build open-source quantum computing software, research quantum error correction under noisy conditions, and engineer post-quantum cryptography tooling to help organizations transition safely to quantum-resistant security.',
    start_url: '/',
    display: 'standalone',
    background_color: '#FFFFFF',
    theme_color: '#D9F94C',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
