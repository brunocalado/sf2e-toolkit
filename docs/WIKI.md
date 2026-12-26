# SF2e Toolkit guide

SF2e Toolkit holds the look that the SF2e modules share. The first part of this guide is for GMs and players. The second is for people who write modules.

- [Install and enable it](#install-and-enable-it)
- [What it changes in your world](#what-it-changes-in-your-world)
- [Troubleshooting](#troubleshooting)
- [Use the look in your own module](#use-the-look-in-your-own-module)

## Install and enable it

You need Foundry VTT v14 (build 14.371 or later) and the Starfinder 2e system 1.7.2 or later.

1. Install any SF2e module that needs the toolkit. If Foundry does not install the toolkit with it, paste this link in **Install Module → Manifest URL**:

```
https://github.com/brunocalado/sf2e-toolkit/releases/latest/download/module.json
```

2. Launch your world, open **Manage Modules** and enable the module you want. Foundry asks to enable the toolkit too.
3. If you enable the toolkit first, the **Dependency Resolution** window lists the other SF2e modules you have installed. Untick the ones you do not want and click **Activate**.

Keep it enabled while any of those modules is on. It has no settings, no windows of its own and nothing for players to do.

## What it changes in your world

Alone, nothing you can see. Its styles only reach the windows and chat cards of the modules that ask for them. Foundry, the character sheets and other modules keep their look.

A chat message that holds only one of the shared cards is framed by the card, in place of Foundry's parchment. The name of who sent it, the time and the menu are still there.

The look is always dark, also when Foundry is in the light theme.

![A chat card with the shared look, with a title, a table of values and two buttons](chat-card.webp)

## Troubleshooting

**A window of an SF2e module has no colours, or its text is hard to read.**
The toolkit is off or out of date. Enable it in **Manage Modules**, check for updates in Foundry's setup screen and reload the page with **Ctrl+F5**.

**Foundry says that a dependency is missing.**
Install SF2e Toolkit from the link above, restart the world and enable the module again.

**Can I turn it off?**
Only after you turn off every module that needs it.

## Use the look in your own module

Any module for Starfinder 2e can use it. Add the toolkit to `relationships.requires` in your `module.json`:

```json
{ "id": "sf2e-toolkit", "type": "module" }
```

Every rule sits under the class `sf2e-toolkit`. Put it on the root of your window or card, beside your own module id.

### A window

```js
static DEFAULT_OPTIONS = {
  classes: ["my-module", "sf2e-toolkit", "sf-window", "themed", "theme-dark"]
};
```

`themed` and `theme-dark` tell Foundry to use its dark values for what the toolkit does not style, such as the resize handle. The same classes work on a `DialogV2`, and its buttons take `class: "sf-btn"` or `class: "sf-btn is-primary"`.

### Components

| Class | What it is |
| --- | --- |
| `sf-btn` | A button. Also `is-primary`, `is-quiet`, `is-icon`, `is-small`, and `is-selected` for the current choice |
| `sf-choice` | A card that is clicked to choose it, on a label with a radio or checkbox, or on a button with `is-selected` |
| `sf-foot` | The strip of buttons that ends a window |
| `sf-field`, `sf-label`, `sf-hint` | A field with a label and a hint |
| `sf-input`, `sf-select`, `sf-search` | Text and number inputs, a select, a search box |
| `sf-check`, `sf-check-row`, `sf-switch` | A toggle, on a checkbox or as a button |
| `sf-tabs` | A tab bar. The current tab has `active` or `aria-selected="true"` |
| `sf-tag` | A trait or a rarity |
| `sf-callout` | A note. `is-pending` blocks progress and `is-warning` is a conflict to fix |
| `sf-state` | A state chip. `is-current`, `is-good`, `is-bad`, `is-sunk`, `is-dashed`, `is-faint`, `is-filled` |
| `sf-tile`, `sf-meter`, `sf-pips`, `sf-acts` | A number tile, a bar, steps, actions left |
| `sf-row`, `sf-row-head` | A list row and its header. The list sets the columns in `--sf-cols` |
| `sf-tip`, `sf-empty` | The body of a tooltip, and an empty list |
| `sf-card`, `sf-data` | The chat card and its table of values |

The markup of the ones that need more than a class is in the comments of [styles/sf2e-design.css](../styles/sf2e-design.css).

### Colours

The colours, spaces and fonts are CSS variables on the same class, in [styles/base.css](../styles/base.css), with a comment on what each one is for. Violet (`--accent`) marks only what is selected or current, and `--bg-selected` is the fill that goes with it. Gold (`--pending`) marks what the user still has to do. `--danger` and `--good` are for harm and success in play.

### A confirmation window

```js
const { confirm } = game.modules.get("sf2e-toolkit").api;
const yes = await confirm({
  module: "my-module",
  title: "Delete store",
  text: `"${store.name}" is deleted with its prices.`,
  yes: "Delete store",
  no: "Cancel"
});
if (yes) await store.delete();
```

It resolves to `true`, to `false`, or to `null` when the window is closed without an answer. `text` is plain text and not HTML, so a name needs no escaping. `title`, `yes` and `no` also take localization keys. `classes` adds classes to the window, and `modal: true` blocks the rest of the screen.

The `api` exists from the `init` hook on. For a window with fields or other buttons, use Foundry's `DialogV2` with the classes above.

### A chat card

```js
const content = await foundry.applications.handlebars.renderTemplate(
  "modules/sf2e-toolkit/templates/sf2e-design/chat-card.hbs",
  {
    module: "my-module",
    source: "My Module",
    kind: "Purchase",
    icon: "fa-solid fa-cart-shopping",
    title: "Laser Pistol",
    rows: [{ label: "Price", value: "30 credits" }],
    actions: [{ action: "undo", label: "Undo" }]
  }
);
await ChatMessage.implementation.create({ content });
```

| Key | What it holds |
| --- | --- |
| `source` | The name of your module, as the players know it |
| `module` | Your module id, added as a class on the card so your styles and listeners find it |
| `kind` | Optional. The kind of message |
| `img` or `icon` | An image path, or Font Awesome classes |
| `title`, `subtitle` | The subject. The subtitle is optional |
| `state` | Optional. `{ classes, icon, label }` for a state chip |
| `rows` | Optional. `{ label, value, delta, harm, meter }` each. `delta` is a change shown after the value, `harm` marks it as a loss, and `meter` is a bar from 0 to 100 |
| `text` | Optional. One plain sentence |
| `actions` | Optional. `{ action, label, icon, primary }` each. `action` becomes the button's `data-action` |

The toolkit draws the buttons and does not listen to them. Add your own listener in the `renderChatMessageHTML` hook. Every text you pass must already be translated.
