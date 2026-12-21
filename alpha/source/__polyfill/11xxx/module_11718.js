// Module ID: 11718
// Function ID: 11719
// Dependencies: [11719, 11721, 11723, 11724, 11725, 11726, 11727, 11728, 11729, 11730, 11731, 11587, 11594, 11596, 11620, 11732, 11627]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11718
import _mod11620 from "module_11620" /* 11620 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11627 */;
import _mod11719 from "module_11719" /* 11719 */;
import _mod11721 from "module_11721" /* 11721 */;
import _mod11723 from "module_11723" /* 11723 */;
import _mod11724 from "module_11724" /* 11724 */;
import _mod11725 from "module_11725" /* 11725 */;
import _mod11726 from "module_11726" /* 11726 */;
import _mod11727 from "module_11727" /* 11727 */;
import _mod11728 from "module_11728" /* 11728 */;
import _mod11729 from "module_11729" /* 11729 */;
import _mod11730 from "module_11730" /* 11730 */;
import _mod11731 from "module_11731" /* 11731 */;
import _mod11732 from "module_11732" /* 11732 */;
import { Chrono } from "module_11587" /* 11587 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  if (flag === undefined) {
    flag = true;
  }
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11620.default(true), , , , , ];
  new module_11620.default(true);
  items[1] = new module_11719.default();
  new module_11719.default();
  items[2] = new module_11721.default();
  new module_11721.default();
  items[3] = new module_11730.default();
  new module_11730.default();
  items[4] = new module_11724.default(flag);
  new module_11724.default(flag);
  items[5] = new module_11725.default();
  new module_11725.default();
  items1 = [new module_11727.default(), ];
  new module_11727.default();
  items1[1] = new module_11726.default();
  new module_11726.default();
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
  const _default = new module_11728.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11729.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11723.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11731.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11732.default();
  unshift5(_default4);
  return tmp;
}
const module_11719 = fn(_mod11719);
const module_11721 = fn(_mod11721);
const module_11723 = fn(_mod11723);
const module_11724 = fn(_mod11724);
const module_11725 = fn(_mod11725);
const module_11726 = fn(_mod11726);
const module_11727 = fn(_mod11727);
const module_11728 = fn(_mod11728);
const module_11729 = fn(_mod11729);
const module_11730 = fn(_mod11730);
const module_11731 = fn(_mod11731);
const module_11620 = fn(_mod11620);
const module_11732 = fn(_mod11732);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11728.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11729.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11723.default();
unshift3(_default2);
let parsers3 = configuration.parsers;
let unshift4 = parsers3.unshift;
let _default3 = new module_11731.default();
unshift4(_default3);
let parsers4 = configuration.parsers;
let unshift5 = parsers4.unshift;
let _default4 = new module_11732.default();
unshift5(_default4);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11587").Chrono(createConfiguration(true));
const Chrono_export = require("module_11587").Chrono;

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
