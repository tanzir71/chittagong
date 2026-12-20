# High Water · Chittagong Port Simulator

[Play High Water in your browser](https://tanzir71.github.io/chittagong/)

Follow the quay from Port Gate 1 to the Container Terminal in Chittagong, Bangladesh. The Karnaphuli rises and falls as you ride. A minute on the docks takes one second in the game.

Move with WASD or the arrow keys, press B to take the bicycle and hold Shift to go faster. On a phone, use the stick and the on-screen buttons.

## About me

I’m [Tanzir Rahman](https://tanziro.com/). I make browser games about places and everyday work in Bangladesh. In High Water, I wanted the river to set the pace of a shift. The same tide that brings a ship in tells you how much time you have to get it ready to sail.

## Development

Use Node.js 22.12+ and run `npm ci`, then `npm run dev`. Run `npm run build` to type-check and generate the static site in `docs/`. GitHub Pages serves that folder from main.

The port is a district module with its own map, rendering and jobs. The standalone host owns input, time, money and the WebGL renderer. The game uses TypeScript, Vite and Three.js 0.187.0.

The port layout and tide table are for play only. Map data © OpenStreetMap contributors via Overture Maps, ESA WorldCover, EC JRC/Google and Mapzen terrain. The derived map is available under ODbL in [public/ctg-port/world](public/ctg-port/world). See [credits](handover/credits.md).
