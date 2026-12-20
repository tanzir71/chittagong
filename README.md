# High Water · Chittagong Port Simulator

[Play High Water in your browser](https://tanzir71.github.io/chittagong/)

Work a shift on the Karnaphuli River in Chittagong (Chattogram), Bangladesh. Take a job at Port Gate 1, unfasten containers on a ship, drive a trailer to the yard or row passengers across at Sadarghat. A minute on the docks takes one second in the game.

The ship has a departure time. Open the deck ahead of the crane and keep the load steady as you lower it onto a trailer. A little planning in the yard can save several moves when a truck arrives to collect a buried box.

## Playing a run

- **Start at the board.** Pick one of three shifts. The port bus takes eight seconds if you want to skip a ride. The board also offers try-outs for tickets as you gain experience.
- **Work with the tide.** Read the tide line before crossing a bar with a loaded lighter. In cyclone season, send the crew to one task while you handle another.
- **Keep your pass.** Pay for food and training out of your wages. Mess dues and money home come due every fourth evening. Three punches end your run.
- **Return to a shift.** Progress stays in this browser. The title screen offers Resume, a ship logbook and your best 50 runs. Export saves a text file. Import merges past scores only.

Move with WASD or the arrow keys, press B to take the bicycle and hold Shift to go faster. Press J for jobs, T for the stall, M for the chart and Esc to pause. Use Space or E to act, F for the second action and G for crew. Shift gives fine control of the crane. You can remap keys under Settings. On a phone, play in landscape and use the stick and the on-screen buttons.

Ships leave on high water. A departure marked +1d falls on the following game day. You can wait for the pilot without losing pay once the ship is ready.

The first visit needs a connection. Once the background download finishes, you can return offline in the same browser. The game needs WebGL 2. There’s no account or installation.

## About me

I’m [Tanzir Rahman](https://tanziro.com/). I make browser games about places and everyday work in Bangladesh. In High Water, I wanted the river to set the pace of a shift. The same tide that brings a ship in tells you how much time you have to get it ready to sail.

## Development

Use Node.js 22.12+ and run `npm ci`, then `npm run dev`. Run `npm run build` to type-check and generate the static site in `docs/`. GitHub Pages serves that folder from main.

The port is a district module with its own map, rendering and jobs. The standalone host owns input, time, money and the WebGL renderer. The game uses TypeScript, Vite and Three.js 0.187.0.

### Checks

Run `npm test` for the TypeScript simulations, save and district checks, the ten camera routes and the seeded job and balance suite. After building, install the development browsers with `npx playwright install chromium firefox webkit`. Run `npm run test:browser -- desktop phone blocked firefox webkit` for browser checks. The `chrome` and `edge` modes use those browsers if installed. The `stages` mode loads generated checkpoints from the game’s own save format, visits twelve work scenes and downloads a share card. Set `REPORT=1` to count WebGL calls and triangles, and `PICTURES=1` to write screenshots to `test-results/`.

The [milestone notes](handover/STATUS.md) describe the simplifications and what has been tested on emulators. The game is in English while the Bangla copy awaits local review.

## Credits

The port layout and tide table are for play only. Map data © OpenStreetMap contributors via Overture Maps, ESA WorldCover, EC JRC/Google and Mapzen terrain. The derived map is available under ODbL in [public/ctg-port/world](public/ctg-port/world). See [credits](handover/credits.md).
