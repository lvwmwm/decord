// Module ID: 11119
// Function ID: 11120
// Dependencies: [11027, 11034, 11036, 11120, 11121, 11122, 11123, 11060, 11124, 11126, 11127, 11128, 11129, 11130, 11131, 11132, 11133, 11134, 11135, 11136, 11067]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11119
import _mod11060 from "module_11060" /* 11060 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11067 */;
import _mod11120 from "module_11120" /* 11120 */;
import _mod11121 from "module_11121" /* 11121 */;
import _mod11122 from "module_11122" /* 11122 */;
import _mod11123 from "module_11123" /* 11123 */;
import _mod11124 from "module_11124" /* 11124 */;
import _mod11126 from "module_11126" /* 11126 */;
import _mod11127 from "module_11127" /* 11127 */;
import _mod11128 from "module_11128" /* 11128 */;
import _mod11129 from "module_11129" /* 11129 */;
import _mod11130 from "module_11130" /* 11130 */;
import _mod11131 from "module_11131" /* 11131 */;
import _mod11132 from "module_11132" /* 11132 */;
import _mod11133 from "module_11133" /* 11133 */;
import _mod11134 from "module_11134" /* 11134 */;
import _mod11135 from "module_11135" /* 11135 */;
import _mod11136 from "module_11136" /* 11136 */;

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
  items = [new module_11060.default(flag2), , , , , , , , , ];
  new module_11060.default(flag2);
  items[1] = new module_11124.default();
  new module_11124.default();
  items[2] = new module_11127.default();
  new module_11127.default();
  items[3] = new module_11128.default();
  new module_11128.default();
  items[4] = new module_11126.default();
  new module_11126.default();
  items[5] = new module_11131.default();
  new module_11131.default();
  items[6] = new module_11129.default();
  new module_11129.default();
  items[7] = new module_11130.default(flag);
  new module_11130.default(flag);
  items[8] = new module_11135.default(flag);
  new module_11135.default(flag);
  items[9] = new module_11136.default(flag);
  new module_11136.default(flag);
  items1 = [new module_11121.default(), ];
  new module_11121.default();
  items1[1] = new module_11120.default();
  new module_11120.default();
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
  const _default = new module_11122.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11123.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11132.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11128.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11134.default();
  unshift5(_default4);
  const parsers5 = tmp.parsers;
  const unshift6 = parsers5.unshift;
  const _default5 = new module_11133.default();
  unshift6(_default5);
  return tmp;
}
const module_11120 = fn(_mod11120);
const module_11121 = fn(_mod11121);
const module_11122 = fn(_mod11122);
const module_11123 = fn(_mod11123);
const module_11060 = fn(_mod11060);
const module_11124 = fn(_mod11124);
const module_11126 = fn(_mod11126);
const module_11127 = fn(_mod11127);
const module_11128 = fn(_mod11128);
const module_11129 = fn(_mod11129);
const module_11130 = fn(_mod11130);
const module_11131 = fn(_mod11131);
const module_11132 = fn(_mod11132);
const module_11133 = fn(_mod11133);
const module_11134 = fn(_mod11134);
const module_11135 = fn(_mod11135);
const module_11136 = fn(_mod11136);
const chrono = new require("module_11027").Chrono(createCasualConfiguration());
const chrono1 = new require("module_11027").Chrono(createConfiguration(true));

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
export const Chrono = require("module_11027").Chrono;
export const ParsingResult = require("ReferenceWithTimezone").ParsingResult;
export const ParsingComponents = require("ReferenceWithTimezone").ParsingComponents;
export const ReferenceWithTimezone = require("ReferenceWithTimezone").ReferenceWithTimezone;
export const Meridiem = require("Meridiem").Meridiem;
export const Weekday = require("Meridiem").Weekday;
export const casual = chrono;
export const strict = chrono1;
