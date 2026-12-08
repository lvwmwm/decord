// Module ID: 11318
// Function ID: 11319
// Dependencies: [11234, 11192, 11199, 11201, 11309, 11310, 11312, 11313, 11314, 11315, 11316, 11317, 11232]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11318
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11232 */;
import _mod11234 from "module_11234" /* 11234 */;
import _mod11309 from "module_11309" /* 11309 */;
import _mod11310 from "module_11310" /* 11310 */;
import _mod11312 from "module_11312" /* 11312 */;
import _mod11313 from "module_11313" /* 11313 */;
import _mod11314 from "module_11314" /* 11314 */;
import _mod11315 from "module_11315" /* 11315 */;
import _mod11316 from "module_11316" /* 11316 */;
import _mod11317 from "module_11317" /* 11317 */;
import { Chrono } from "module_11192" /* 11192 */;

const require = globalThis.__r;

function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11310.default(), , , , ];
  new module_11310.default();
  items[1] = new module_11313.default();
  new module_11313.default();
  items[2] = new module_11315.default();
  new module_11315.default();
  items[3] = new module_11314.default();
  new module_11314.default();
  items[4] = new module_11312.default();
  new module_11312.default();
  items1 = [new module_11316.default(), ];
  new module_11316.default();
  items1[1] = new module_11317.default();
  new module_11317.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11234.default));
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
  const _default = new module_11309.default();
  unshift(_default);
  return tmp;
}
const module_11234 = fn(_mod11234);
const module_11309 = fn(_mod11309);
const module_11310 = fn(_mod11310);
const module_11312 = fn(_mod11312);
const module_11313 = fn(_mod11313);
const module_11314 = fn(_mod11314);
const module_11315 = fn(_mod11315);
const module_11316 = fn(_mod11316);
const module_11317 = fn(_mod11317);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11309.default();
unshift(_default);
const chrono = new Chrono(configuration);
const configuration1 = createConfiguration();
const parsers1 = configuration1.parsers;
const unshift2 = parsers1.unshift;
const _default1 = new module_11309.default();
unshift2(_default1);
const chrono2 = new Chrono(configuration1);
const chrono1 = new require("module_11192").Chrono(createConfiguration());
const Chrono_export = require("module_11192").Chrono;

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
export const hant = chrono;
export const casual = chrono2;
export const strict = chrono1;
