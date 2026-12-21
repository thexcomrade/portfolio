# Devanarayanan V S · Portfolio

[Visit the live portfolio](https://thexcomrade-portfolio.vercel.app/)

## Project gallery

Select a cover to explore the project on GitHub. These workstation illustrations are concept artwork.

<table>
  <tr>
    <td align="center" width="33%"><a href="https://github.com/thexcomrade/saferent"><img src="public/projects/covers/saferent-studio.webp" alt="SafeRent workstation" width="300"><br><strong>SafeRent</strong></a></td>
    <td align="center" width="33%"><a href="https://github.com/thexcomrade/tripgeni"><img src="public/projects/covers/tripgenius-studio.webp" alt="Trip Geni workstation" width="300"><br><strong>Trip Geni</strong></a></td>
    <td align="center" width="33%"><a href="https://github.com/thexcomrade/DEEP-FAKE-FACE-DETECTION"><img src="public/projects/covers/deepfake-studio.webp" alt="Deepfake Face Detection System workstation" width="300"><br><strong>Deepfake Face Detection System</strong></a></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="https://github.com/thexcomrade/parallax"><img src="public/projects/covers/parallax-studio.webp" alt="PARALLAX workstation" width="300"><br><strong>PARALLAX</strong></a></td>
    <td align="center" width="33%"><a href="https://github.com/thexcomrade/trustmile"><img src="public/projects/covers/trustmile-studio.webp" alt="TRUSTMILE workstation" width="300"><br><strong>TRUSTMILE</strong></a></td>
    <td align="center" width="33%"><a href="https://github.com/thexcomrade/NutriPlan-AI"><img src="public/projects/covers/nutriplan-studio.webp" alt="Nutri Plan AI workstation" width="300"><br><strong>Nutri Plan AI</strong></a></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="https://github.com/thexcomrade/smart-obstacle-avoiding-robot"><img src="public/projects/covers/robot-studio.webp" alt="Bluetooth Obstacle Avoidance Robot workstation" width="300"><br><strong>Bluetooth Obstacle Avoidance Robot</strong></a></td>
    <td align="center" width="33%"><a href="https://github.com/thexcomrade/FROBO"><img src="public/projects/covers/frobo-studio.webp" alt="FROBO Companion Robot workstation" width="300"><br><strong>FROBO Companion Robot</strong></a></td>
    <td align="center" width="33%"><a href="https://github.com/thexcomrade/Love-Chronicles"><img src="public/projects/covers/lovechronicles-studio.webp" alt="Love Chronicles workstation" width="300"><br><strong>Love Chronicles</strong></a></td>
  </tr>
</table>

## Local development

Use Node.js 24 and the checked-in lockfile.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Edit the project list in `data/projects.ts` and place square WebP artwork in `public/projects/covers/`.

## Checks

```sh
npm run lint
npx tsc --noEmit
node --test tests/*.test.mjs
npm run build
```
