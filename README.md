# Vespers II · The Silent Archive

A solitary first-person walk through a Gothic cathedral large enough to hold a city. Built with TypeScript, three.js and WebGL 2.

![An abandoned library with books, scrolls and a reading desk.](screenshots/II.jpg)

**[Download Vespers II](https://github.com/TensusDS/vespers/releases/download/v2.0.0/Vespers-II.html)** · [Release notes](https://github.com/TensusDS/vespers/releases/tag/v2.0.0)

Follow the stairs to the upper galleries. The library, reliquaries and handwritten prayers preserve the last traces of the people who lived here.

## Play

Save the HTML file and open it in a browser with hardware acceleration. It works offline. Click to enter and turn up the sound for the bells and the distant fall of stone.

| Key | Action |
| --- | --- |
| WASD · Mouse | Walk and look around |
| Shift · F | Run · Focus |
| E | Interact near a bell or the organ |
| Tab · R | Map · Return to the starting point |
| M · Q | Toggle sound · Switch rendering quality |

## Editions

| Edition | Standalone build | Source |
| --- | --- | --- |
| [II · The Silent Archive](https://github.com/TensusDS/vespers/releases/tag/v2.0.0) | [Download HTML](https://github.com/TensusDS/vespers/releases/download/v2.0.0/Vespers-II.html) | [v2.0.0](https://github.com/TensusDS/vespers/tree/v2.0.0) |
| [I · The High Nave](https://github.com/TensusDS/vespers/releases/tag/v1.0.0) | [Download HTML](https://github.com/TensusDS/vespers/releases/download/v1.0.0/Vespers-I.html) | [v1.0.0](https://github.com/TensusDS/vespers/tree/v1.0.0) |

## Build from source

Use Node.js 22.22 or later with npm. Check out the tag in the table for the edition you want.

```sh
npm ci
npm run dev
```

```sh
npm run typecheck
npm test
npm run build
```

The build produces `dist/Vespers.html`. The Rolldown version is pinned to reproduce the archived HTML.

## Credits

Vespers is part of Forgotten Worlds Almanac by TensusDS. The architecture is generated in code and the soundscape uses Web Audio. The [art directory](art/) contains AI-generated textures and their [prompts](art/prompts.json).

[MIT license](LICENSE) · [three.js license](licenses/three.txt)
