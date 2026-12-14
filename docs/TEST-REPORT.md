# Test report

December 14, 2026 · `security-2027`

## Completed

| Check | Result |
| --- | --- |
| Static build | `npm run build` completed on Node v24.13.1 and generated two blog entries. Netlify Build completed locally in the Deploy Preview context. |
| Routing and headers | Netlify Dev returned 200 for English, Korean and Chinese sample routes including bare and trailing-slash variants, 404 for an unknown route, and 200 for `/admin/`. The baseline headers and separate admin Report-Only CSP were present. |
| Four dictionaries | All four dictionaries have the same keys. Every HTML translation reference exists and translated attributes use the approved set. The existing personal essay on About is preserved in English and marked with its document language. |
| CDN integrity | Both registry tarballs passed SHA-512 verification. Script bytes from npm and jsDelivr matched, and the resulting SHA-384 values matched the SRI attributes. |
| Secrets and repository hygiene | Gitleaks reported zero findings in the redacted original Git history and working tree. `git diff --check` completed successfully. |
| Stripe | The exact configured Stripe link returned 200 on `donate.stripe.com`. No payment was made. |
| Naranhi offline and checksum | The local candidate checksum matched its companion file. Headless Chrome opened the local file with network offline, rendered a passage and made zero HTTP requests. |

## Failed or pending

- Production Identity `/settings` returned 500 despite an available health route. Login, recovery, invitation, role authorization and any authenticated CMS change remain unverified.
- Hosted form receipt and spam handling require the site account and an approved test context. A synthetic browser submission can verify the page’s POST payload and acknowledgment without submitting form data to production.
- The public download correctly returned 404 in Netlify Dev. Downloading an approved release and verifying its bytes and attachment headers is deferred until clearance.
- Hosted Netlify Deploy Preview results are tracked on the pull request and in the deployment report.
- Full Naranhi offline regression coverage, encrypted import/export, concurrency and the remaining browser and OS matrix are open. See the [release checklist](NARANHI-RELEASE-CHECKLIST.md).
