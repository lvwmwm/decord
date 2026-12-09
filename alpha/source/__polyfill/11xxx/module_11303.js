// Module ID: 11303
// Function ID: 11304
// Dependencies: [11211, 11218, 11220, 11304, 11305, 11306, 11307, 11244, 11308, 11310, 11311, 11312, 11313, 11314, 11315, 11316, 11317, 11318, 11319, 11320, 11251]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11303
import _mod11244 from "module_11244" /* 11244 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11251 */;
import _mod11304 from "module_11304" /* 11304 */;
import _mod11305 from "module_11305" /* 11305 */;
import _mod11306 from "module_11306" /* 11306 */;
import _mod11307 from "module_11307" /* 11307 */;
import _mod11308 from "module_11308" /* 11308 */;
import _mod11310 from "module_11310" /* 11310 */;
import _mod11311 from "module_11311" /* 11311 */;
import _mod11312 from "module_11312" /* 11312 */;
import _mod11313 from "module_11313" /* 11313 */;
import _mod11314 from "module_11314" /* 11314 */;
import _mod11315 from "module_11315" /* 11315 */;
import _mod11316 from "module_11316" /* 11316 */;
import _mod11317 from "module_11317" /* 11317 */;
import _mod11318 from "module_11318" /* 11318 */;
import _mod11319 from "module_11319" /* 11319 */;
import _mod11320 from "module_11320" /* 11320 */;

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
  items = [new module_11244.default(flag2), , , , , , , , , ];
  new module_11244.default(flag2);
  items[1] = new module_11308.default();
  new module_11308.default();
  items[2] = new module_11311.default();
  new module_11311.default();
  items[3] = new module_11312.default();
  new module_11312.default();
  items[4] = new module_11310.default();
  new module_11310.default();
  items[5] = new module_11315.default();
  new module_11315.default();
  items[6] = new module_11313.default();
  new module_11313.default();
  items[7] = new module_11314.default(flag);
  new module_11314.default(flag);
  items[8] = new module_11319.default(flag);
  new module_11319.default(flag);
  items[9] = new module_11320.default(flag);
  new module_11320.default(flag);
  items1 = [new module_11305.default(), ];
  new module_11305.default();
  items1[1] = new module_11304.default();
  new module_11304.default();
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
  const _default = new module_11306.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11307.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11316.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11312.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11318.default();
  unshift5(_default4);
  const parsers5 = tmp.parsers;
  const unshift6 = parsers5.unshift;
  const _default5 = new module_11317.default();
  unshift6(_default5);
  return tmp;
}
const module_11304 = fn(_mod11304);
const module_11305 = fn(_mod11305);
const module_11306 = fn(_mod11306);
const module_11307 = fn(_mod11307);
const module_11244 = fn(_mod11244);
const module_11308 = fn(_mod11308);
const module_11310 = fn(_mod11310);
const module_11311 = fn(_mod11311);
const module_11312 = fn(_mod11312);
const module_11313 = fn(_mod11313);
const module_11314 = fn(_mod11314);
const module_11315 = fn(_mod11315);
const module_11316 = fn(_mod11316);
const module_11317 = fn(_mod11317);
const module_11318 = fn(_mod11318);
const module_11319 = fn(_mod11319);
const module_11320 = fn(_mod11320);
const chrono = new require("module_11211").Chrono(createCasualConfiguration());
const chrono1 = new require("module_11211").Chrono(createConfiguration(true));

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
export const Chrono = require("module_11211").Chrono;
export const ParsingResult = require("ReferenceWithTimezone").ParsingResult;
export const ParsingComponents = require("ReferenceWithTimezone").ParsingComponents;
export const ReferenceWithTimezone = require("ReferenceWithTimezone").ReferenceWithTimezone;
export const Meridiem = require("Meridiem").Meridiem;
export const Weekday = require("Meridiem").Weekday;
export const casual = chrono;
export const strict = chrono1;
