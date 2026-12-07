# KO Paing portfolio

A frontend-only, long-scrolling portfolio built with React, TanStack Start, TypeScript, and Tailwind v4 in Lovable. No database, admin panel, or CMS is included. The requested vanilla-site stack was adapted to the supported Lovable framework with approval.

## Update projects
1. Open `src/data/portfolio.ts` and edit the `projects` array.
2. Copy an existing entry and supply a unique `id`, `title`, `summary`, and verified `technologies`.
3. Set `image` to an approved topology image URL; use Lovable Assets to upload the file and use the returned pointer’s `url`. Keep null if unavailable. The current fallback is explicitly conceptual.
4. Add verified `details`, `githubUrl`, and optional `demoUrl`. Keep missing fields null.
5. Preview the changes and verify links. Publishing changes requires a new deployment; editing the data does not update a published site automatically.

## Owner materials
In `src/data/portfolio.ts`, replace null profile fields with real GitHub/LinkedIn URLs, the owner’s email, and an uploaded CV URL. The CV download stays disabled until supplied. Use an actual PDF CV, upload via Lovable Assets, and set `cvUrl` to its URL.

## EmailJS setup
Messages currently **cannot be sent** and are not stored anywhere. The form visibly says setup is pending and never simulates success.
1. Create and configure the owner’s EmailJS service and email template.
2. Confirm the template sends to the owner’s intended fixed recipient, never a browser-supplied recipient.
3. Use template variables `from_name`, `reply_to`, and `message`. Configure content escaping in EmailJS; do not render untrusted message HTML.
4. Replace `emailConfig: null` in `src/data/portfolio.ts` with `{ serviceId, templateId, publicKey, recipientConfirmed: true }` only after owner confirmation. These must be public browser configuration values, never private secrets.
5. Enable EmailJS allowed-origin restrictions for preview and production and provider-side spam/rate controls. The form includes a honeypot, input bounds, browser validation, and schema validation. This browser-only integration does not replace provider-side abuse defenses.
6. Test a submission through the actual form, confirm receipt with the owner, and test failure handling before claiming delivery is active. The browser calls EmailJS’s documented `/api/v1.0/email/send` endpoint.

## Images and video
The cover is a generated, person-free server-room illustration, not the owner’s workplace. The network diagram is conceptual, not the actual project topology. Identity footage has not been generated. Obtain the reference photo and confirm the requested provider access/authorization before generating it. Keep static imagery for mobile/reduced-motion fallback and provide pause controls if adding footage.

## Development and checks
Use `bun install`, `bun run dev`, and `bun run test`. Lovable runs preview builds automatically. Global styling lives in `src/styles.css`; the index route defines its own social metadata. No absolute social image URL is tagged because the cover asset uses a relative hosting URL.

## Deployment
This is a preview, not a published site. Do not deploy before owner review and explicit approval. Hostinger deployment requires the actual domain, authorized hosting access, and verification of a suitable deployment method for TanStack Start; copying a vanilla HTML folder is not a supported export of this project. Lovable asset URLs also require an appropriate hosting resolution if moving away from Lovable. Confirm that separately before promising a Hostinger package. Verify the live URL after any authorized deployment.
