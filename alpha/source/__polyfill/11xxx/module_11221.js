// Module ID: 11221
// Function ID: 11222
// Dependencies: [11136, 11094, 11101, 11103, 11222, 11205, 11207, 11208, 11209, 11210, 11223, 11224, 11134]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11221
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11134 */;
import _mod11136 from "module_11136" /* 11136 */;
import _mod11205 from "module_11205" /* 11205 */;
import _mod11207 from "module_11207" /* 11207 */;
import _mod11208 from "module_11208" /* 11208 */;
import _mod11209 from "module_11209" /* 11209 */;
import _mod11210 from "module_11210" /* 11210 */;
import _mod11222 from "module_11222" /* 11222 */;
import _mod11223 from "module_11223" /* 11223 */;
import _mod11224 from "module_11224" /* 11224 */;
import { Chrono } from "module_11094" /* 11094 */;

const require = globalThis.__r;

function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11205.default(), , , , ];
  new module_11205.default();
  items[1] = new module_11208.default();
  new module_11208.default();
  items[2] = new module_11210.default();
  new module_11210.default();
  items[3] = new module_11209.default();
  new module_11209.default();
  items[4] = new module_11207.default();
  new module_11207.default();
  items1 = [new module_11223.default(), ];
  new module_11223.default();
  items1[1] = new module_11224.default();
  new module_11224.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11136.default));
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
  const tmp = createConfiguration();
  const parsers = tmp.parsers;
  const unshift = parsers.unshift;
  const _default = new module_11222.default();
  unshift(_default);
  return tmp;
}
const module_11136 = fn(_mod11136);
const module_11222 = fn(_mod11222);
const module_11205 = fn(_mod11205);
const module_11207 = fn(_mod11207);
const module_11208 = fn(_mod11208);
const module_11209 = fn(_mod11209);
const module_11210 = fn(_mod11210);
const module_11223 = fn(_mod11223);
const module_11224 = fn(_mod11224);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11222.default();
unshift(_default);
const chrono = new Chrono(configuration);
const configuration1 = createConfiguration();
const parsers1 = configuration1.parsers;
const unshift2 = parsers1.unshift;
const _default1 = new module_11222.default();
unshift2(_default1);
const chrono2 = new Chrono(configuration1);
const chrono1 = new require("module_11094").Chrono(createConfiguration());
const Chrono_export = require("module_11094").Chrono;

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
export const hans = chrono;
export const casual = chrono2;
export const strict = chrono1;
