// Module ID: 11254
// Function ID: 11255
// Dependencies: [11255, 11257, 11258, 11259, 11260, 11261, 11262, 11182, 11189, 11191, 11263, 11264, 11228, 11222]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11254
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11222 */;
import _mod11228 from "module_11228" /* 11228 */;
import _mod11255 from "module_11255" /* 11255 */;
import _mod11257 from "module_11257" /* 11257 */;
import _mod11258 from "module_11258" /* 11258 */;
import _mod11259 from "module_11259" /* 11259 */;
import _mod11260 from "module_11260" /* 11260 */;
import _mod11261 from "module_11261" /* 11261 */;
import _mod11262 from "module_11262" /* 11262 */;
import _mod11263 from "module_11263" /* 11263 */;
import _mod11264 from "module_11264" /* 11264 */;
import { Chrono } from "module_11182" /* 11182 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  if (flag === undefined) {
    flag = true;
  }
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11255.default(), , , , ];
  new module_11255.default();
  items[1] = new module_11259.default();
  new module_11259.default();
  items[2] = new module_11264.default();
  new module_11264.default();
  items[3] = new module_11260.default();
  new module_11260.default();
  items[4] = new module_11261.default();
  new module_11261.default();
  items1 = [new module_11263.default(), , ];
  new module_11263.default();
  items1[1] = new module_11262.default();
  new module_11262.default();
  items1[2] = new module_11257.default();
  new module_11257.default();
  const result = includeCommonConfiguration(obj, flag);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11228.default));
  return result;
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
  const _default = new module_11258.default();
  unshift(_default);
  return tmp;
}
const module_11255 = fn(_mod11255);
const module_11257 = fn(_mod11257);
const module_11258 = fn(_mod11258);
const module_11259 = fn(_mod11259);
const module_11260 = fn(_mod11260);
const module_11261 = fn(_mod11261);
const module_11262 = fn(_mod11262);
const module_11263 = fn(_mod11263);
const module_11264 = fn(_mod11264);
const module_11228 = fn(_mod11228);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11258.default();
unshift(_default);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11182").Chrono(createConfiguration(true));
const Chrono_export = require("module_11182").Chrono;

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
