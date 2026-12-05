// Module ID: 11222
// Function ID: 11223
// Dependencies: [11137, 11095, 11102, 11104, 11223, 11206, 11208, 11209, 11210, 11211, 11224, 11225, 11135]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11222
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11135 */;
import _mod11137 from "module_11137" /* 11137 */;
import _mod11206 from "module_11206" /* 11206 */;
import _mod11208 from "module_11208" /* 11208 */;
import _mod11209 from "module_11209" /* 11209 */;
import _mod11210 from "module_11210" /* 11210 */;
import _mod11211 from "module_11211" /* 11211 */;
import _mod11223 from "module_11223" /* 11223 */;
import _mod11224 from "module_11224" /* 11224 */;
import _mod11225 from "module_11225" /* 11225 */;
import { Chrono } from "module_11095" /* 11095 */;

const require = globalThis.__r;

function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11206.default(), , , , ];
  new module_11206.default();
  items[1] = new module_11209.default();
  new module_11209.default();
  items[2] = new module_11211.default();
  new module_11211.default();
  items[3] = new module_11210.default();
  new module_11210.default();
  items[4] = new module_11208.default();
  new module_11208.default();
  items1 = [new module_11224.default(), ];
  new module_11224.default();
  items1[1] = new module_11225.default();
  new module_11225.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11137.default));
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
  const _default = new module_11223.default();
  unshift(_default);
  return tmp;
}
const module_11137 = fn(_mod11137);
const module_11223 = fn(_mod11223);
const module_11206 = fn(_mod11206);
const module_11208 = fn(_mod11208);
const module_11209 = fn(_mod11209);
const module_11210 = fn(_mod11210);
const module_11211 = fn(_mod11211);
const module_11224 = fn(_mod11224);
const module_11225 = fn(_mod11225);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11223.default();
unshift(_default);
const chrono = new Chrono(configuration);
const configuration1 = createConfiguration();
const parsers1 = configuration1.parsers;
const unshift2 = parsers1.unshift;
const _default1 = new module_11223.default();
unshift2(_default1);
const chrono2 = new Chrono(configuration1);
const chrono1 = new require("module_11095").Chrono(createConfiguration());
const Chrono_export = require("module_11095").Chrono;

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
