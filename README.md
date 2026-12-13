# Vespers IV · The Infinite Choir

A solitary first-person walk through a Gothic cathedral large enough to hold a city. Built with TypeScript, three.js and WebGL 2.

![A lamplit crossing between enormous towers under a painted vault.](screenshots/IV.jpg)

**[Download Vespers IV](https://github.com/TensusDS/vespers/releases/download/v4.0.0/Vespers-IV.html)** · [Release notes](https://github.com/TensusDS/vespers/releases/tag/v4.0.0)

Leave the sanctuary by either side bridge. A network of walkways spans 20 km across a city of spires, cells and ritual chambers beneath vaults rising 4 km above the nave.

Press **Tab** to open the atlas. Try **2** for the Earth mosaic, **4** for the crystal chamber and **8** for the far edge. Press **G** while the atlas is open to switch maps.

## Play

Save the HTML file and open it in a browser with hardware acceleration. It works offline. Click to enter and turn up the sound for the bells and the distant fall of stone.

| Key | Action |
| --- | --- |
| WASD · Mouse | Walk and look around |
| Shift · F | Run · Focus |
| E | Interact near a bell or the organ |
| Tab · R | Map · Return to the starting point |
| M · Q | Toggle sound · Switch rendering quality |

## Four walks

| Edition | Standalone build | Source |
| --- | --- | --- |
| [IV · The Infinite Choir](https://github.com/TensusDS/vespers/releases/tag/v4.0.0) | [Download HTML](https://github.com/TensusDS/vespers/releases/download/v4.0.0/Vespers-IV.html) | [v4.0.0](https://github.com/TensusDS/vespers/tree/v4.0.0) |
| [III · The City Beneath the Vault](https://github.com/TensusDS/vespers/releases/tag/v3.0.0) | [Download HTML](https://github.com/TensusDS/vespers/releases/download/v3.0.0/Vespers-III.html) | [v3.0.0](https://github.com/TensusDS/vespers/tree/v3.0.0) |
| [II · The Silent Archive](https://github.com/TensusDS/vespers/releases/tag/v2.0.0) | [Download HTML](https://github.com/TensusDS/vespers/releases/download/v2.0.0/Vespers-II.html) | [v2.0.0](https://github.com/TensusDS/vespers/tree/v2.0.0) |
| [I · The High Nave](https://github.com/TensusDS/vespers/releases/tag/v1.0.0) | [Download HTML](https://github.com/TensusDS/vespers/releases/download/v1.0.0/Vespers-I.html) | [v1.0.0](https://github.com/TensusDS/vespers/tree/v1.0.0) |

### Inside the city

| [I · High nave](screenshots/I.jpg) | [II · Library](screenshots/II.jpg) |
| --- | --- |
| ![Nave](screenshots/I.jpg) | ![Library](screenshots/II.jpg) |
| [III · The Earth](screenshots/III.jpg) | [IV · The vigil](screenshots/vigil.jpg) |
| ![Earth](screenshots/III.jpg) | ![Vigil](screenshots/vigil.jpg) |

The outer roads use repeated architectural modules. Eight interior designs appear in different pairs along the route. The ceiling districts and distant skyline are scenery. The atlas marks the walkable bridges.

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
