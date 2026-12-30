# Poppy Chaos

A tiny copy of Poppy: a seed tray and a 4 by 4 bed. It runs. It also has **four planted bugs** in `seedTray.ts` and `bed.ts`, and maybe a surprise in `main.ts`. Find them, prove them, fix them.

## Run it

    npm install
    npm run dev      # opens the page
    npm test         # runs the tests

## How it should behave (anything else is a bug)

**Search**
- Upper or lower case doesn't matter, and part of a name is enough. "basil" and "BAS" both find Basil.

**Sort by harvest**
- Quickest harvest first, slowest last, using the lower number of days.

**Neighbors**
- A square touches up to 8 others, corners included.
- When you plant a crop, every known pairing with a touching neighbor shows up, no matter which of the two went in first.

**Summary line**
- "X of Y squares used", where Y is every square in the bed.
- First harvest is the planted crop with the lowest number of days.

**Harvest label**
- "25 to 40 days", or "70 days" when both numbers match, or "60+ days" when there's no upper number.

The data in `src/data.ts` is correct. Don't change it.
