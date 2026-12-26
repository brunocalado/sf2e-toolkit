/*!
 * SF2e Toolkit
 * 2026 https://github.com/brunocalado
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License version 3.
 */

import { MODULE_ID } from "./constants.js";

/**
 * Asks before something is done, in the shared look. The words and what follows the answer are the caller's.
 * @param {object} options
 * @param {string} options.module       The id of the module that asks
 * @param {string} options.title        A text or a localization key
 * @param {string} options.text         One plain, localized text. It is not HTML, so names go in as they are
 * @param {string} options.yes          The button that does it, as a text or a localization key
 * @param {string} options.no           The other button, likewise
 * @param {string[]} [options.classes]  More classes for the window
 * @param {boolean} [options.modal]     Whether the rest of the screen waits for the answer
 * @returns {Promise<boolean|null>}     null when the window is closed without an answer
 */
export function confirm({ module, title, text, yes, no, classes = [], modal = false }) {
  const content = document.createElement("p");
  content.textContent = text;
  return foundry.applications.api.DialogV2.confirm({
    classes: [module, MODULE_ID, "sf-window", "themed", "theme-dark", ...classes],
    window: { title },
    content: content.outerHTML,
    modal,
    // The empty icon takes away the one that core gives each button.
    yes: { label: yes, icon: "", class: "sf-btn is-primary" },
    no: { label: no, icon: "", class: "sf-btn" }
  });
}
