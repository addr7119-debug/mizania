/** @type {import('next').NextConfig} */
const rawRepo = process.env.NEXT_PUBLIC_REPO_NAME || '';

// Si le dépôt est nommé "<pseudo>.github.io", il est déployé à la racine (pas de sous-dossier).
// S'il est nommé "mizania" ou autre, il est déployé sous "/<nom-du-depot>".
const isUserRootSite = rawRepo.toLowerCase().endsWith('.github.io');
const repoName = isUserRootSite ? '' : rawRepo;

const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  basePath: repoName ? `/${repoName}` : undefined,
  trailingSlash: true,
  images: {
    unoptimized: true,
    domains: ["images.unsplash.com"],
  },
};

export default nextConfig;
