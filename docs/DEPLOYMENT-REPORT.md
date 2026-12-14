# Deployment report

## Branch and target

- Repository `pilgrim-web/goodmindsociety.org`. Work branch `security-2027`. Target `main`.
- Both remote branches started at `ad9792`. The Netlify build uses Node 24, runs `npm run build`, and publishes `public`.
- Local Netlify Build completed successfully with the `deploy-preview` context. Local Netlify Dev served the public, localized and admin routes and returned a proper 404 for missing pages.
- Opened [draft PR #1](https://github.com/pilgrim-web/goodmindsociety.org/pull/1) against `main`. Netlify posted a successful [Deploy Preview](https://deploy-preview-1--goodmindsociety.netlify.app). The PR is unmerged and the Naranhi file is absent from the published directory.

## Preview and failed checks

- Verified hosted responses for the homepage, localized routes, admin and 404s, including the public and admin CSP policies.
- Production `/admin/` and the Identity health route returned 200. Its public Identity settings route returned 500. Preview settings returned 200 with self-registration disabled. Successful CMS authentication and Gateway authorization are still required.
- The tracked config has CSP in Report-Only. The Netlify Drawer on the standard preview URL reported inline-style and frame violations. Public pages passed the browser suite via the immutable deploy permalink. The pinned Decap bundle reported eval-related events when opening the hosted sign-in dialog. The sign-in dialog still opened when the test browser enforced the proposed policy, which omits `unsafe-eval`. Disable the Drawer in Netlify collaboration settings or use the deploy permalink for validation before enforcement. Cover hosted Forms, authenticated editor login, invite, recovery and publishing before enforcement. [Netlify custom headers](https://docs.netlify.com/manage/routing/headers/) · [Drawer troubleshooting](https://docs.netlify.com/deploy/review-deploys/netlify-drawer-for-feedback/troubleshoot-the-netlify-drawer/)

## Account-owner gates

1. Verify the Netlify repository and production branch mapping. Review Deploy Preview access, Identity and Git Gateway configuration, restricted editor roles and protected `main` settings.
2. Check form detection. Hosted form markup retained the detection attributes that Netlify normally strips. Test the three form names in an isolated preview or with approved fixtures. Verify receipt, spam filtering and submission access in Netlify. Confirm retention and notification settings against the public privacy wording.
3. Confirm the Stripe dashboard payment link matches the present destination and account owner. Review payment configuration without moving the public site to direct card handling.
4. Confirm security and licensing clearance before publishing any Naranhi file. See the [release checklist](NARANHI-RELEASE-CHECKLIST.md).
5. Leave the changes in review until High findings that affect the rollout are resolved and an owner approves production. Roll back a future deployed change through Netlify’s previous verified production deploy and reconcile the source branch through Git review.
