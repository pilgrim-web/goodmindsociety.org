# Deployment report

## Branch and target

- Repository `pilgrim-web/goodmindsociety.org`. Work branch `security-2027`. Target `main`.
- Both remote branches started at `ad9792`. The Netlify build uses Node 24, runs `npm run build`, and publishes `public`.
- Local Netlify Build completed successfully with the `deploy-preview` context. Local Netlify Dev served the public, localized and admin routes and returned a proper 404 for missing pages.
- Production and downloads remain outside the rollout. CSS, JavaScript and HTML changes are reviewable independently of the Naranhi release candidate.

## Preview and failed checks

- Hosted Deploy Preview status is tracked on the pull request. Local Netlify Dev validates file configuration and routing. Account policy and hosted edge behavior require the hosted preview or account access.
- Production `/admin/` and the Identity health route returned 200. Its public Identity settings route returned 500. Successful CMS authentication is still required to validate the account and callback flow.
- The tracked config has CSP in Report-Only. Leave it there until the public pages, native Forms, editor login, invite and recovery, and publishing workflow have clean preview checks. Admin styles and the pinned Decap path accommodate editor runtime requirements. Review CSP again when updating either bundle. [Netlify custom headers](https://docs.netlify.com/manage/routing/headers/)

## Account-owner gates

1. Verify the Netlify repository and production branch mapping. Review Deploy Preview access, Identity and Git Gateway configuration, restricted editor roles and protected `main` settings.
2. Test the three form names in an isolated preview or with approved fixtures. Verify receipt, spam filtering and submission access in Netlify. Confirm retention and notification settings against the public privacy wording.
3. Confirm the Stripe dashboard payment link matches the present destination and account owner. Review payment configuration without moving the public site to direct card handling.
4. Confirm security and licensing clearance before publishing any Naranhi file. See the [release checklist](NARANHI-RELEASE-CHECKLIST.md).
5. Leave the changes in review until High findings that affect the rollout are resolved and an owner approves production. Roll back a future deployed change through Netlify’s previous verified production deploy and reconcile the source branch through Git review.
