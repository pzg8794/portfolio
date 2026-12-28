# garciapiterz.com

The public website lives in `site/`. Do not deploy the repository root or upload application records. The independent research, teaching and software portals continue to publish from their own repositories.

## Release

After changing CSS or the portrait, run `node embed-preview.mjs` to refresh the offline HTML and its exact style security hash. Verify with `node embed-preview.mjs --check`. Keep the editable assets alongside the page.

1. Edit the site and run `node check-site.mjs` (Node 20+). Inspect the page at desktop and phone widths. Verify that the contact link and evidence are still current.
2. Review the change, commit and push. Check that the remote main commit matches HEAD.
3. Build the release from that commit with `git archive --format=zip --output=/path/to/new-release.zip HEAD:site` (use a new temporary filename outside the repository). In Cloudflare Pages → garciapiterz → Create deployment, upload that ZIP to production. Alternatively, if already authenticated for this project, use `wrangler pages deploy site --project-name=garciapiterz --branch=main` with a clean checkout. Pushing alone does not publish this direct-upload project.
4. Compare the served HTML and stylesheets at the deployment URL, the root and www with the release. Check HTTPS, expand the destination counts and open a project. Keep prior deployments for rollback. Use the prior successful Pages deployment if a release fails; domain registration and nameservers are independent of releases.

## Evidence and style

- [Capstone source counts](https://github.com/pzg8794/quantum-research-exhibit/blob/fef1e0268ea8af084754dd9f0cf33a3dae898be4/data/poster-evidence.json) and [public research index](https://pzg8794.github.io/quantum-research-exhibit/projects.html).
- Shared CSS: [portfolio-v1.css](https://github.com/pzg8794/quantum-research-exhibit/blob/fef1e0268ea8af084754dd9f0cf33a3dae898be4/portfolio-v1.css) and [portfolio-navigation.css](https://github.com/pzg8794/quantum-research-exhibit/blob/fef1e0268ea8af084754dd9f0cf33a3dae898be4/portfolio-navigation.css). Local copies keep the site self-contained. Site-specific rules live in personal.css.
- The site links only to the public research exhibit, not the working management console. The clinical research is proposed; the access comparison describes one simulated baseline.
