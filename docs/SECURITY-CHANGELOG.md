# Security changelog

## December 14, 2026

### Completed

- Added Netlify security headers and scoped report-only CSP for public pages and the editor. Documented sandboxed attachment delivery for a future approved file.
- Moved page-specific styling into the first-party stylesheet. Preserved the five existing hero images and the page layouts. Improved mobile menu keyboard behavior, text contrast and fallback visibility.
- Restricted translated attributes and URL schemes, preserved text-only rendering, validated blog slugs and improved network error fallbacks. Added exact multilingual routes, localized 404 content and working policy links.
- Pinned the CMS and Identity Widget scripts with SRI, moved Identity callbacks to the same-origin editor, enabled CMS editorial workflow, and moved new CMS uploads outside the published directory.
- Kept the native Netlify forms and added a shared acknowledgment route, input bounds and private-information prompts. Retained the existing hosted Stripe checkout destination.
- Added the four-language Naranhi section and a linked policy page covering privacy, terms, credits, licenses, copyright, security reports and donations.
- Switched the build to Node 24 LTS and excluded generated build files from Git.

### Failed or unresolved

- The public production Identity settings endpoint returned HTTP 500. Authenticated checks remain open.
- CSP enforcement awaits successful preview tests. Naranhi distribution remains blocked by its security and licensing review.
- Social destinations and the individual Naranhi developer attribution need verification before publishing either as a link or credit.

### Account-owner work

Review Netlify Identity, Git Gateway, Forms, branch protections, privacy wording and Stripe account settings against the [security audit](SECURITY-AUDIT.md). See the [deployment report](DEPLOYMENT-REPORT.md) for rollout and rollback.
