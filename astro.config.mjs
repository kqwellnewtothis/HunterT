import { defineConfig } from 'astro/config';

const isGitHubActions = process.env.GITHUB_ACTIONS === 'true';
const githubRepo = process.env.GITHUB_REPOSITORY ?? '';
const [owner = '', repo = ''] = githubRepo.split('/');

const isUserOrOrgSite =
  Boolean(owner && repo) && repo.toLowerCase() === `${owner.toLowerCase()}.github.io`;

const site = isGitHubActions && owner
  ? `https://${owner}.github.io`
  : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : 'http://localhost:4321';

const base = isGitHubActions && repo && !isUserOrOrgSite ? `/${repo}` : '/';

export default defineConfig({
  site,
  base,
  output: 'static',
});
