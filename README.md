# Stream Vault — FMHY Video Directory

A Dark Cinema Projection Vault web app indexing **183 curated sites across all 11 categories** from [fmhy.net/video](https://fmhy.net/video), gated behind a configurable **3-Step Unlock Gate** (Follow 2 X accounts + Paste X post link) and powered by 60fps **Sakuga VFX** spring + Canvas button and toggle animations.

## Configure Gate Accounts & Required Post Link
Edit `src/config/gateConfig.ts`:
- Set `requiredPostUrl` to your exact X post URL (e.g. `https://x.com/itsawful911/status/...`)
- Update `accounts[1]` with your second X account's display name, handle, and URL

## Run Locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

## Credits
- **Curator Credit:** [awful (@itsawful911)](https://x.com/itsawful911)
- **Source Directory:** [fmhy.net/video](https://fmhy.net/video)
- **VFX Style:** [Sakuga VFX](https://sakuga-vfx.vercel.app/gallery/)
