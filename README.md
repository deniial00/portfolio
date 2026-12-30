# Daniel Hofbauer — GIS & agentic engineering

A SolidJS portfolio with an interactive alpine map, project case studies and two illustrative research maps. Select a waypoint or a project in the grid or list. Drag the relief map, or focus it and use the arrow keys to pan, `+` / `-` to zoom and `Home` to reset. The trail is a project index, not a hiking route.

## Run locally

Use Node.js 22.12+ and Yarn Classic. No API keys or external tile server required.

```sh
yarn install --frozen-lockfile
yarn dev
```

`yarn build` type-checks and builds the static site in `dist`. Run `yarn preview` for a local preview. The Docker image serves the production build on port 8080.

## Deployment

A push to `main` deploys to [hofbauer.cloud](https://hofbauer.cloud/). The GitHub `production` environment is restricted to that branch. The runner joins Tailscale for the job using GitHub OIDC and the `TS_OAUTH_CLIENT_ID` and `TS_AUDIENCE` environment variables. Limit `tag:portfolio-deploy` to TCP port 22 on the deployment host.

Set `HCLOUD_HOST` to the server's Tailscale address and pin its SSH host key for that address in `HCLOUD_KNOWN_HOST`. The dedicated `HCLOUD_DEPLOY_KEY` secret can only submit a commit ID to the server.

The server runs a root-owned copy of `deploy/hcloud.sh` at `/usr/local/sbin/deploy-portfolio`. Update that copy separately after reviewing changes to the deployment command. It builds the current `main` revision, replaces only the portfolio service and restores the previous image if the upstream check fails.

## Credits

- The Grossglockner relief and 50 m contours are derived from [Mapzen Terrain Tiles](https://registry.opendata.aws/terrain-tiles/), accessed December 28, 2026. Austria terrain data © offene Daten Österreichs – Digitales Geländemodell (DGM) Österreich ([CC BY 3.0 AT](https://creativecommons.org/licenses/by/3.0/at/)). Europe terrain data produced using Copernicus data and information funded by the European Union – EU-DEM layers.
- [RustGIS](https://github.com/opengeos/RustGIS) and [GeoLibre](https://github.com/opengeos/GeoLibre) project covers are cropped from their [world map](https://assets.rustgis.app/images/hero.webp) and [NYC showcase](https://assets.geolibre.app/images/nyc-buildings.webp). Case study screenshots: [RustGIS engineering coordinates](https://github.com/opengeos/RustGIS/pull/5154) and [GeoLibre MCP map preview](https://github.com/opengeos/GeoLibre/pull/3097).
- Betongold Austria uses the game’s [illustrated board](https://games.hofbauer.cloud/map/paint-1600.webp) and [official artwork](https://games.hofbauer.cloud/paint/imperial-share.png). The research maps are original schematic illustrations, not cadastral records.
