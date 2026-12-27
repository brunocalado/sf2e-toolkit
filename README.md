# SF2e Toolkit

The look that my Starfinder 2e modules share: the colours, the fonts, the windows, the buttons and the chat cards. With it, a starship battle, a shop and a rules search look like parts of the same game.

![Windows of Quick Rules, Visioner and Summons side by side, with the same dark frame, fonts and violet accents](docs/look.webp)

[![Buy Me a Coffee](https://img.shields.io/badge/Buy_Me_a_Coffee-Donate-FFDD00?style=for-the-badge&logo=buy-me-a-coffee&logoColor=black)](https://buymeacoffee.com/mestredigital) [![More Modules](https://img.shields.io/badge/Foundry%20VTT-More%20Modules-red?style=for-the-badge&logo=gamepad)](https://mestredigital.online/pages/projetos-en)

**[Read the guide](docs/WIKI.md)**

## Do I need it?

Only if you use one of the modules below. It does nothing alone, and a module that needs it asks for it when you install or enable that module, so there is no reason to install it by itself.

| Module | What it does |
| --- | --- |
| [SF2e Builder](https://github.com/brunocalado/sf2e-builder) | Creates characters and levels them up |
| [SF2e Combater](https://github.com/brunocalado/sf2e-combater) | Plans and tracks the actions of a turn in combat |
| [SF2e Hazarder](https://github.com/brunocalado/sf2e-hazarder) | Runs hazards |
| [SF2e Quick Rules](https://github.com/brunocalado/sf2e-quickrules) | Searches the rules |
| [SF2e Starship Battle](https://github.com/brunocalado/sf2e-sbattle) | Runs tactical starship battles |
| [SF2e Stellar Rolls](https://github.com/brunocalado/sf2e-stellar-rolls) | Asks the players for a check and shows it on a 3D table |
| [SF2e Store](https://github.com/brunocalado/sf2e-store) | Runs shops |
| [SF2e Summons](https://github.com/brunocalado/sf2e-summons) | Puts summoned creatures on the map |
| [SF2e Visioner](https://github.com/brunocalado/sf2e-visioner) | Tracks visibility and cover between tokens |

## Installation

If Foundry does not install it together with one of the modules above, use this manifest link:

```
https://github.com/brunocalado/sf2e-toolkit/releases/latest/download/module.json
```

When you enable it, Foundry opens the **Dependency Resolution** window. The other SF2e modules you have installed are listed there under Optional Dependencies, already ticked. Untick the ones you do not want and click **Activate**.

It needs Foundry VTT 14 (build 371 or later) and the Starfinder 2e system 1.7.2 or later. It has no settings.

The [guide](docs/WIKI.md) also shows how another module can use the same look. The [changelog](CHANGELOG.md) lists what changed in each version.

## License

The code is under the GNU General Public License version 3. See [LICENSE](LICENSE).

The fonts Space Grotesk, Inter and JetBrains Mono are under the SIL Open Font License 1.1, and their licences are in the `fonts` folder. Every asset, with its source and licence, is in [docs/ASSETS.md](docs/ASSETS.md).

The module contains no game rules. Starfinder is a trademark of Paizo Inc., which does not publish, endorse or sponsor this module.
