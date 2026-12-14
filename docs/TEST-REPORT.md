# Test report

December 14, 2026 · `security-2027`

## Completed

| Check | Result |
| --- | --- |
| Static build | `npm run build` completed on Node v24.13.1 and generated two blog entries. Netlify Build completed locally in the Deploy Preview context. |
| Routing and headers | Netlify Dev returned 200 for English, Korean and Chinese sample routes including bare and trailing-slash variants, 404 for an unknown route, and 200 for `/admin/`. The baseline headers and separate admin Report-Only CSP were present. |
| Four dictionaries | All four dictionaries have the same keys. Every HTML translation reference exists and translated attributes use the approved set. The existing personal essay on About is preserved in English and marked with its document language. |
| Desktop and mobile Chrome | 72 localized page loads passed at 1440×900 and 360×800 on Netlify Dev and again on the hosted deploy permalink. The suite checked headings, navigation, language changes with search and fragment preservation, mobile keyboard behavior, overflow, and console errors. |
| Client behavior | Unsafe URL schemes and duplicate slugs were rejected. Translation and blog fetch fallbacks worked. Contact, volunteer and partner submitted the expected POST fields and displayed the acknowledgment with the responses intercepted in Chrome. |
| Hosted Deploy Preview | GitHub reported Netlify success for [PR #1](https://github.com/pilgrim-web/goodmindsociety.org/pull/1). The preview served the security headers and returned 404 for the reports and the Naranhi candidate. Browser checks used the [deploy permalink](https://6b1fa7c68d627ace7bf50593--goodmindsociety.netlify.app), which excludes the Netlify Drawer. |
| CMS initial load | Both admin scripts loaded with SRI in Chrome. The hosted CMS login dialog opened, its email and password fields were present, and the hosted Identity settings returned `disable_signup: true`. The dialog also worked when the browser locally enforced the proposed CSP. No credentials were submitted. |
| CDN integrity | Both registry tarballs passed SHA-512 verification. Script bytes from npm and jsDelivr matched, and the resulting SHA-384 values matched the SRI attributes. |
| Secrets and repository hygiene | Gitleaks reported zero findings in the redacted original Git history and working tree. `git diff --check` completed successfully. |
| Stripe | The exact configured Stripe link returned 200 on `donate.stripe.com`. No payment was made. |
| Naranhi offline and checksum | The local candidate checksum matched its companion file. Headless Chrome opened the local file with network offline, rendered two editions in parallel, opened word lookup, and saved and reloaded a synthetic note. The browser made zero HTTP requests. |

## Failed or pending

- Production Identity `/settings` returned 500 despite an available health route. Login, recovery, invitation, role authorization and any authenticated CMS change remain unverified.
- All three hosted forms still expose `data-netlify="true"`. Netlify normally removes this attribute after form detection. Verify detection and submission delivery in the dashboard with an approved test context. The browser tests intercepted all POSTs to avoid sending synthetic messages to a shared inbox. [Netlify Forms setup](https://docs.netlify.com/manage/forms/setup/)
- The public download correctly returned 404 in Netlify Dev. Downloading an approved release and verifying its bytes and attachment headers is deferred until clearance.
- The standard preview URL reported CSP violations for the Netlify Drawer’s inline styles and frames. The same site passed browser checks on the deployment permalink. The site owner can turn off the Drawer during CSP validation. [Netlify Drawer troubleshooting](https://docs.netlify.com/deploy/review-deploys/netlify-drawer-for-feedback/troubleshoot-the-netlify-drawer/)
- The CMS bundle reported eval-related CSP violations during the hosted login smoke test. Leave `unsafe-eval` out of the policy and clear authenticated editor validation before applying enforcement.
- Full Naranhi offline regression coverage, encrypted import/export, concurrency and the remaining browser and OS matrix are open. See the [release checklist](NARANHI-RELEASE-CHECKLIST.md).
