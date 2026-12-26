/*!
 * SF2e Toolkit
 * 2026 https://github.com/brunocalado
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License version 3.
 */

import { confirm } from "./confirm.js";
import { MODULE_ID } from "./constants.js";

// Reached through the api and never by importing a file: a module whose import fails does not load at all.
Hooks.once("init", () => {
  game.modules.get(MODULE_ID).api = { confirm };
});
