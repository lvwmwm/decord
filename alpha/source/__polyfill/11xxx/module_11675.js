// Module ID: 11675
// Function ID: 11676
// Dependencies: [11676, 11678, 11680, 11681, 11682, 11683, 11684, 11685, 11686, 11687, 11688, 11544, 11551, 11553, 11577, 11689, 11584]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11675
import _mod11577 from "module_11577" /* 11577 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11584 */;
import _mod11676 from "module_11676" /* 11676 */;
import _mod11678 from "module_11678" /* 11678 */;
import _mod11680 from "module_11680" /* 11680 */;
import _mod11681 from "module_11681" /* 11681 */;
import _mod11682 from "module_11682" /* 11682 */;
import _mod11683 from "module_11683" /* 11683 */;
import _mod11684 from "module_11684" /* 11684 */;
import _mod11685 from "module_11685" /* 11685 */;
import _mod11686 from "module_11686" /* 11686 */;
import _mod11687 from "module_11687" /* 11687 */;
import _mod11688 from "module_11688" /* 11688 */;
import _mod11689 from "module_11689" /* 11689 */;
import { Chrono } from "module_11544" /* 11544 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  if (flag === undefined) {
    flag = true;
  }
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11577.default(true), , , , , ];
  new module_11577.default(true);
  items[1] = new module_11676.default();
  new module_11676.default();
  items[2] = new module_11678.default();
  new module_11678.default();
  items[3] = new module_11687.default();
  new module_11687.default();
  items[4] = new module_11681.default(flag);
  new module_11681.default(flag);
  items[5] = new module_11682.default();
  new module_11682.default();
  items1 = [new module_11684.default(), ];
  new module_11684.default();
  items1[1] = new module_11683.default();
  new module_11683.default();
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
  const _default = new module_11685.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11686.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11680.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11688.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11689.default();
  unshift5(_default4);
  return tmp;
}
const module_11676 = fn(_mod11676);
const module_11678 = fn(_mod11678);
const module_11680 = fn(_mod11680);
const module_11681 = fn(_mod11681);
const module_11682 = fn(_mod11682);
const module_11683 = fn(_mod11683);
const module_11684 = fn(_mod11684);
const module_11685 = fn(_mod11685);
const module_11686 = fn(_mod11686);
const module_11687 = fn(_mod11687);
const module_11688 = fn(_mod11688);
const module_11577 = fn(_mod11577);
const module_11689 = fn(_mod11689);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11685.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11686.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11680.default();
unshift3(_default2);
let parsers3 = configuration.parsers;
let unshift4 = parsers3.unshift;
let _default3 = new module_11688.default();
unshift4(_default3);
let parsers4 = configuration.parsers;
let unshift5 = parsers4.unshift;
let _default4 = new module_11689.default();
unshift5(_default4);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11544").Chrono(createConfiguration(true));
const Chrono_export = require("module_11544").Chrono;

export function parse(arg0, arg1, arg2) {
  const casual = exports.casual;
  return casual.parse(arg0, arg1, arg2);
}
export function parseDate(arg0, arg1, arg2) {
  const casual = exports.casual;
  return casual.parseDate(arg0, arg1, arg2);
}
export { createCasualConfiguration };
export { createConfiguration };
export { Chrono_export as Chrono };
export const ParsingResult = require("ReferenceWithTimezone").ParsingResult;
export const ParsingComponents = require("ReferenceWithTimezone").ParsingComponents;
export const ReferenceWithTimezone = require("ReferenceWithTimezone").ReferenceWithTimezone;
export const Meridiem = require("Meridiem").Meridiem;
export const Weekday = require("Meridiem").Weekday;
export const casual = chrono;
export const strict = chrono1;
