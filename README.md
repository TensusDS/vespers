# Vespers I · The High Nave

A solitary first-person walk through a Gothic cathedral large enough to hold a city. Built with TypeScript, three.js and WebGL 2.

![Sunlight from the rose window falls across the empty nave.](screenshots/I.jpg)

**[Download Vespers I](https://github.com/TensusDS/vespers/releases/download/v1.0.0/Vespers-I.html)** · [Release notes](https://github.com/TensusDS/vespers/releases/tag/v1.0.0)

Walk the nave, cross the bridges and climb the stairs around the great bell. Listen for the echo after you ring it.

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
