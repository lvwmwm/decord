// Module ID: 11373
// Function ID: 11374
// Dependencies: [11281, 11288, 11290, 11374, 11375, 11376, 11377, 11314, 11378, 11380, 11381, 11382, 11383, 11384, 11385, 11386, 11387, 11388, 11389, 11390, 11321]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11373
import _mod11314 from "module_11314" /* 11314 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11321 */;
import _mod11374 from "module_11374" /* 11374 */;
import _mod11375 from "module_11375" /* 11375 */;
import _mod11376 from "module_11376" /* 11376 */;
import _mod11377 from "module_11377" /* 11377 */;
import _mod11378 from "module_11378" /* 11378 */;
import _mod11380 from "module_11380" /* 11380 */;
import _mod11381 from "module_11381" /* 11381 */;
import _mod11382 from "module_11382" /* 11382 */;
import _mod11383 from "module_11383" /* 11383 */;
import _mod11384 from "module_11384" /* 11384 */;
import _mod11385 from "module_11385" /* 11385 */;
import _mod11386 from "module_11386" /* 11386 */;
import _mod11387 from "module_11387" /* 11387 */;
import _mod11388 from "module_11388" /* 11388 */;
import _mod11389 from "module_11389" /* 11389 */;
import _mod11390 from "module_11390" /* 11390 */;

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
  items = [new module_11314.default(flag2), , , , , , , , , ];
  new module_11314.default(flag2);
  items[1] = new module_11378.default();
  new module_11378.default();
  items[2] = new module_11381.default();
  new module_11381.default();
  items[3] = new module_11382.default();
  new module_11382.default();
  items[4] = new module_11380.default();
  new module_11380.default();
  items[5] = new module_11385.default();
  new module_11385.default();
  items[6] = new module_11383.default();
  new module_11383.default();
  items[7] = new module_11384.default(flag);
  new module_11384.default(flag);
  items[8] = new module_11389.default(flag);
  new module_11389.default(flag);
  items[9] = new module_11390.default(flag);
  new module_11390.default(flag);
  items1 = [new module_11375.default(), ];
  new module_11375.default();
  items1[1] = new module_11374.default();
  new module_11374.default();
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
  const _default = new module_11376.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11377.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11386.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11382.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11388.default();
  unshift5(_default4);
  const parsers5 = tmp.parsers;
  const unshift6 = parsers5.unshift;
  const _default5 = new module_11387.default();
  unshift6(_default5);
  return tmp;
}
const module_11374 = fn(_mod11374);
const module_11375 = fn(_mod11375);
const module_11376 = fn(_mod11376);
const module_11377 = fn(_mod11377);
const module_11314 = fn(_mod11314);
const module_11378 = fn(_mod11378);
const module_11380 = fn(_mod11380);
const module_11381 = fn(_mod11381);
const module_11382 = fn(_mod11382);
const module_11383 = fn(_mod11383);
const module_11384 = fn(_mod11384);
const module_11385 = fn(_mod11385);
const module_11386 = fn(_mod11386);
const module_11387 = fn(_mod11387);
const module_11388 = fn(_mod11388);
const module_11389 = fn(_mod11389);
const module_11390 = fn(_mod11390);
const chrono = new require("module_11281").Chrono(createCasualConfiguration());
const chrono1 = new require("module_11281").Chrono(createConfiguration(true));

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
export const Chrono = require("module_11281").Chrono;
export const ParsingResult = require("ReferenceWithTimezone").ParsingResult;
export const ParsingComponents = require("ReferenceWithTimezone").ParsingComponents;
export const ReferenceWithTimezone = require("ReferenceWithTimezone").ReferenceWithTimezone;
export const Meridiem = require("Meridiem").Meridiem;
export const Weekday = require("Meridiem").Weekday;
export const casual = chrono;
export const strict = chrono1;
