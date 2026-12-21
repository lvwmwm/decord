// Module ID: 11743
// Function ID: 11744
// Dependencies: [11744, 11746, 11748, 11749, 11750, 11751, 11752, 11753, 11754, 11755, 11756, 11587, 11594, 11596, 11620, 11757, 11632, 11627]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11743
import _mod11620 from "module_11620" /* 11620 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11627 */;
import _mod11632 from "module_11632" /* 11632 */;
import _mod11744 from "module_11744" /* 11744 */;
import _mod11746 from "module_11746" /* 11746 */;
import _mod11748 from "module_11748" /* 11748 */;
import _mod11749 from "module_11749" /* 11749 */;
import _mod11750 from "module_11750" /* 11750 */;
import _mod11751 from "module_11751" /* 11751 */;
import _mod11752 from "module_11752" /* 11752 */;
import _mod11753 from "module_11753" /* 11753 */;
import _mod11754 from "module_11754" /* 11754 */;
import _mod11755 from "module_11755" /* 11755 */;
import _mod11756 from "module_11756" /* 11756 */;
import _mod11757 from "module_11757" /* 11757 */;
import { Chrono } from "module_11587" /* 11587 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11632.default(), , , , , , ];
  new module_11632.default();
  items[1] = new module_11620.default(true);
  new module_11620.default(true);
  items[2] = new module_11744.default();
  new module_11744.default();
  items[3] = new module_11746.default();
  new module_11746.default();
  items[4] = new module_11755.default();
  new module_11755.default();
  items[5] = new module_11749.default(flag);
  new module_11749.default(flag);
  items[6] = new module_11750.default();
  new module_11750.default();
  items1 = [new module_11752.default(), ];
  new module_11752.default();
  items1[1] = new module_11751.default();
  new module_11751.default();
  return includeCommonConfiguration(obj, flag);
}
const fn = this && this.__importDefault || ((__esModule) => {
  let tmp2;
  const tmp = __esModule;
  if (!tmp) {
    tmp2 = { default: __esModule };
    const obj = { default: __esModule };
  } else {
    tmp2 = __esModule;
  }
  return tmp2;
});
function createCasualConfiguration() {
  const tmp = createConfiguration(false);
  const parsers = tmp.parsers;
  const unshift = parsers.unshift;
  const _default = new module_11753.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11754.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11748.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11756.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11757.default();
  unshift5(_default4);
  return tmp;
}
const module_11744 = fn(_mod11744);
const module_11746 = fn(_mod11746);
const module_11748 = fn(_mod11748);
const module_11749 = fn(_mod11749);
const module_11750 = fn(_mod11750);
const module_11751 = fn(_mod11751);
const module_11752 = fn(_mod11752);
const module_11753 = fn(_mod11753);
const module_11754 = fn(_mod11754);
const module_11755 = fn(_mod11755);
const module_11756 = fn(_mod11756);
const module_11620 = fn(_mod11620);
const module_11757 = fn(_mod11757);
const module_11632 = fn(_mod11632);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11753.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11754.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11748.default();
unshift3(_default2);
let parsers3 = configuration.parsers;
let unshift4 = parsers3.unshift;
let _default3 = new module_11756.default();
unshift4(_default3);
let parsers4 = configuration.parsers;
let unshift5 = parsers4.unshift;
let _default4 = new module_11757.default();
unshift5(_default4);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11587").Chrono(createConfiguration(true));
const Chrono_export = require("module_11587").Chrono;

export { createCasualConfiguration };
export { createConfiguration };
export function parse(arg0, arg1, arg2) {
  const casual = exports.casual;
  return casual.parse(arg0, arg1, arg2);
}
export function parseDate(arg0, arg1, arg2) {
  const casual = exports.casual;
  return casual.parseDate(arg0, arg1, arg2);
}
export { Chrono_export as Chrono };
export const ParsingResult = require("ReferenceWithTimezone").ParsingResult;
export const ParsingComponents = require("ReferenceWithTimezone").ParsingComponents;
export const ReferenceWithTimezone = require("ReferenceWithTimezone").ReferenceWithTimezone;
export const Meridiem = require("Meridiem").Meridiem;
export const Weekday = require("Meridiem").Weekday;
export const casual = chrono;
export const strict = chrono1;
