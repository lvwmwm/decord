// Module ID: 11482
// Function ID: 11483
// Dependencies: [11390, 11397, 11399, 11483, 11484, 11485, 11486, 11423, 11487, 11489, 11490, 11491, 11492, 11493, 11494, 11495, 11496, 11497, 11498, 11499, 11430]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11482
import _mod11423 from "module_11423" /* 11423 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11430 */;
import _mod11483 from "module_11483" /* 11483 */;
import _mod11484 from "module_11484" /* 11484 */;
import _mod11485 from "module_11485" /* 11485 */;
import _mod11486 from "module_11486" /* 11486 */;
import _mod11487 from "module_11487" /* 11487 */;
import _mod11489 from "module_11489" /* 11489 */;
import _mod11490 from "module_11490" /* 11490 */;
import _mod11491 from "module_11491" /* 11491 */;
import _mod11492 from "module_11492" /* 11492 */;
import _mod11493 from "module_11493" /* 11493 */;
import _mod11494 from "module_11494" /* 11494 */;
import _mod11495 from "module_11495" /* 11495 */;
import _mod11496 from "module_11496" /* 11496 */;
import _mod11497 from "module_11497" /* 11497 */;
import _mod11498 from "module_11498" /* 11498 */;
import _mod11499 from "module_11499" /* 11499 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  if (flag === undefined) {
    flag = true;
  }
  let flag2 = arg1;
  if (arg1 === undefined) {
    flag2 = true;
  }
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11423.default(flag2), , , , , , , , , ];
  new module_11423.default(flag2);
  items[1] = new module_11487.default();
  new module_11487.default();
  items[2] = new module_11490.default();
  new module_11490.default();
  items[3] = new module_11491.default();
  new module_11491.default();
  items[4] = new module_11489.default();
  new module_11489.default();
  items[5] = new module_11494.default();
  new module_11494.default();
  items[6] = new module_11492.default();
  new module_11492.default();
  items[7] = new module_11493.default(flag);
  new module_11493.default(flag);
  items[8] = new module_11498.default(flag);
  new module_11498.default(flag);
  items[9] = new module_11499.default(flag);
  new module_11499.default(flag);
  items1 = [new module_11484.default(), ];
  new module_11484.default();
  items1[1] = new module_11483.default();
  new module_11483.default();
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
  let flag = arg0;
  if (arg0 === undefined) {
    flag = true;
  }
  const tmp = createConfiguration(false, flag);
  const parsers = tmp.parsers;
  const unshift = parsers.unshift;
  const _default = new module_11485.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11486.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11495.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11491.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11497.default();
  unshift5(_default4);
  const parsers5 = tmp.parsers;
  const unshift6 = parsers5.unshift;
  const _default5 = new module_11496.default();
  unshift6(_default5);
  return tmp;
}
const module_11483 = fn(_mod11483);
const module_11484 = fn(_mod11484);
const module_11485 = fn(_mod11485);
const module_11486 = fn(_mod11486);
const module_11423 = fn(_mod11423);
const module_11487 = fn(_mod11487);
const module_11489 = fn(_mod11489);
const module_11490 = fn(_mod11490);
const module_11491 = fn(_mod11491);
const module_11492 = fn(_mod11492);
const module_11493 = fn(_mod11493);
const module_11494 = fn(_mod11494);
const module_11495 = fn(_mod11495);
const module_11496 = fn(_mod11496);
const module_11497 = fn(_mod11497);
const module_11498 = fn(_mod11498);
const module_11499 = fn(_mod11499);
const chrono = new require("module_11390").Chrono(createCasualConfiguration());
const chrono1 = new require("module_11390").Chrono(createConfiguration(true));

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
export const Chrono = require("module_11390").Chrono;
export const ParsingResult = require("ReferenceWithTimezone").ParsingResult;
export const ParsingComponents = require("ReferenceWithTimezone").ParsingComponents;
export const ReferenceWithTimezone = require("ReferenceWithTimezone").ReferenceWithTimezone;
export const Meridiem = require("Meridiem").Meridiem;
export const Weekday = require("Meridiem").Weekday;
export const casual = chrono;
export const strict = chrono1;
