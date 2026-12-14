# GoodMindSociety.org security audit

December 14, 2026 · `security-2027` · Baseline `ad9792`

The review covered the tracked repository, production HTTPS and public payment and Identity endpoints, all locally reachable Git refs, and the local Naranhi 1.4 Beta candidate. Reports and audit tooling sit outside the Netlify publish directory. No Critical issue was confirmed in the reviewed scope.

## Findings

| Severity | Finding | Disposition |
| --- | --- | --- |
| High | The legacy CMS uses Git Gateway with a production branch target. The site repository cannot attest to account registration, role restrictions, or branch protection. Production Identity health returned 200 and its public settings endpoint returned 500. | Editorial workflow replaces direct saves and CMS media stays outside `public`. The owner must verify invite-only registration, explicit Gateway roles, revoked inactive users, and mandatory review on `main`. Authenticated invite, recovery, role and publishing checks are required before production rollout. |
| High | Naranhi contains full New Testament datasets whose exact editions and distribution rights have not been established. | The file remains outside the repository and publish directory. See [Naranhi release checklist](NARANHI-RELEASE-CHECKLIST.md). |
| Medium | Public pages and the editor loaded unpinned or unverified scripts. | Both editor scripts are pinned and use SHA-384 SRI. npm registry tarball integrity was verified and the published JavaScript bytes matched jsDelivr. Identity executes only in the editor. |
| Medium | The live home response had HSTS but lacked the baseline clickjacking, MIME and CSP headers checked. | Added HSTS, `X-Frame-Options`, `X-Content-Type-Options`, Referrer Policy and Permissions Policy. CSP is in Report-Only for public pages and the CMS. The attachment and enforced sandbox headers are documented for the future approved file. |
| Medium | The URL helper recognized unsafe schemes and assigned translation values to arbitrary named attributes. | Only explicitly supported schemes pass. Cross-origin links require HTTPS. Fragment links remain local. Translation attributes are limited to `aria-label`, `placeholder` and `title`. Blog content renders into text nodes. Post queries accept one valid slug and invalid routes return 404. |
| Medium | CMS media was directed to the public image folder. | CMS uploads now land in `content/blog-media`. Existing hero artwork and other tracked public assets stay in place. Branch protection is still required because Gateway authorization is account-level. |
| Medium | The Naranhi candidate can partially apply a note import if a storage write fails. The vault uses a non-atomic compare then write across tabs. | Release blocked. Validate imports and decrypts using a shared schema, make record persistence transactional, and verify concurrent and interrupted saves before approval. |
| Low | The frontmatter parser used ordinary objects for arbitrary keys and accepted duplicate or malformed article slugs. | Uses null-prototype maps, checks slug shape and uniqueness during build, and accepts LF or CRLF files. |
| Low | The native contact success message was driven by a query flag and hidden form controls could receive keyboard focus. | Native forms use a shared acknowledgment route, hidden honeypots, required fields and length limits. Netlify filtering remains the server-side control. |
| Low | The public home page loaded Identity for all visitors. | The site forwards recognized authentication callbacks to the same-origin editor. Public pages otherwise use first-party assets and language storage. Forms use Netlify and checkout is hosted by Stripe. |
| Informational | Four placeholder social destinations had no verified URLs across the site, along with unfinished legal links. | The social labels are plain text. Policy and copyright pages are linked throughout the site. |
| Informational | Production uses Netlify HTTPS. The configured Stripe URL returned 200 at the existing `donate.stripe.com` destination. | The Stripe owner must confirm the intended merchant, currency, payment configuration and any receipt language in the dashboard. No card fields are present on the site. |

## Dependency and secret checks

- Node 24 LTS runs the build. The site has no installed npm production or build dependency. [Node.js release schedule](https://nodejs.org/en/about/previous-releases)
- An independent npm install resolution for Decap CMS 3.19.0 and Netlify Identity Widget 2.0.4 reported one High advisory for `trim <0.0.3` and one Moderate group for `css-what`. This resolution differs from the upstream distribution served by the site. The Decap release source maps identify the bundled `trim` as 0.0.3. No corresponding `css-what` module appeared in the served entry bundles or the Decap distribution’s chunk maps. These checks establish the observed artifact contents, with no claim that every transitive dependency in every editor flow has been cleared. [trim advisory](https://github.com/advisories/GHSA-w5p7-h5w8-2hfq) · [css-what advisory](https://github.com/advisories/GHSA-9j36-46c5-8qff)
- Gitleaks 8.30.1 reported zero findings across 14 original reachable commits and the working tree with full redaction. Server logs, external secrets, deleted remote refs, account configuration and personal data in third-party systems fall outside this scan.
- Existing images were inventoried by file type. The review made no new authorship or redistribution claims about the existing site imagery.

## Account checks and open issues

- Verify Netlify Identity and Git Gateway settings, require editor roles and invitation-only access, and review Gateway token scope. Require GitHub reviews on `main` without an editor or Gateway bypass. Consider a supported authentication and repository backend migration with the owner. [Git Gateway status and roles](https://docs.netlify.com/manage/security/secure-access-to-sites/git-gateway/) · [Netlify Identity registration](https://docs.netlify.com/manage/security/secure-access-to-sites/identity/registration-login/)
- Confirm Netlify Forms detection, notification recipients, handling of spam, and access to and retention of submissions. Test Identity and forms in an owner-approved preview context. [Netlify Forms setup](https://docs.netlify.com/manage/forms/setup/) · [Netlify spam filters](https://docs.netlify.com/manage/forms/spam-filters/)
- Validate CSP with successful editor, forms and identity workflows on the Deploy Preview before switching the public and CMS policies to enforcement. See the [deployment report](DEPLOYMENT-REPORT.md) and [test report](TEST-REPORT.md).
