# mcgrath-ai.com

The live site, as served by Cloudflare (Worker morning-glitter-3d74). Every page is in `public/`.

To upload changes, run this from this folder on a computer where Wrangler is logged in to Cloudflare:

    npx wrangler deploy

The upload replaces every file on the site with what is in `public/`. Cloudflare keeps old versions: `npx wrangler rollback` undoes the last upload.
