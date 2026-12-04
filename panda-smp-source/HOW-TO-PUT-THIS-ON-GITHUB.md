# Put PANDA SMP on GitHub

Three ways, easiest first.

## 1. Let Lovable do it (no uploading)

In the Lovable editor: click the **+** next to the chat box → **Project → GitHub**
(also under **Project settings → Git**). Sign in, pick your account, and Lovable
creates a private repository with all of this code and keeps it in sync both ways.

## 2. Upload this folder yourself

1. Go to https://github.com/new and create an empty repository (don't tick
   "Add a README").
2. On the new repository page click **uploading an existing file**.
3. Drag the files from this folder in (keep the `src` and `public` folders
   intact), then click **Commit changes**.

## 3. Use the git command line

```sh
unzip panda-smp-source.zip
cd panda-smp-source
git init
git add .
git commit -m "PANDA SMP website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```

Replace `YOUR-USERNAME/YOUR-REPO` with your repository name.

## Running the site after it is on GitHub

```sh
npm install
npm run dev
```

Then open the address it prints. `npm run build` makes the publishable version.

## Notes

- `node_modules` is deliberately not included: `npm install` recreates it.
- `src/routeTree.gen.ts` is generated automatically; it is included so the
  checkout works straight away.
- The panda logo is included at `public/panda-smp-logo.webp`. Inside Lovable the
  page loads it from Lovable's own storage, so nothing to do there. If you run
  this copy somewhere else and the logo is missing, open
  `src/assets/panda-smp-logo.webp.asset.json` and change its `url` value to
  `/panda-smp-logo.webp`.
