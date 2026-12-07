// Module ID: 11309
// Function ID: 11310
// Dependencies: [11224, 11182, 11189, 11191, 11310, 11293, 11295, 11296, 11297, 11298, 11311, 11312, 11222]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11309
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11222 */;
import _mod11224 from "module_11224" /* 11224 */;
import _mod11293 from "module_11293" /* 11293 */;
import _mod11295 from "module_11295" /* 11295 */;
import _mod11296 from "module_11296" /* 11296 */;
import _mod11297 from "module_11297" /* 11297 */;
import _mod11298 from "module_11298" /* 11298 */;
import _mod11310 from "module_11310" /* 11310 */;
import _mod11311 from "module_11311" /* 11311 */;
import _mod11312 from "module_11312" /* 11312 */;
import { Chrono } from "module_11182" /* 11182 */;

const require = globalThis.__r;

function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11293.default(), , , , ];
  new module_11293.default();
  items[1] = new module_11296.default();
  new module_11296.default();
  items[2] = new module_11298.default();
  new module_11298.default();
  items[3] = new module_11297.default();
  new module_11297.default();
  items[4] = new module_11295.default();
  new module_11295.default();
  items1 = [new module_11311.default(), ];
  new module_11311.default();
  items1[1] = new module_11312.default();
  new module_11312.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11224.default));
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
  const _default = new module_11310.default();
  unshift(_default);
  return tmp;
}
const module_11224 = fn(_mod11224);
const module_11310 = fn(_mod11310);
const module_11293 = fn(_mod11293);
const module_11295 = fn(_mod11295);
const module_11296 = fn(_mod11296);
const module_11297 = fn(_mod11297);
const module_11298 = fn(_mod11298);
const module_11311 = fn(_mod11311);
const module_11312 = fn(_mod11312);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11310.default();
unshift(_default);
const chrono = new Chrono(configuration);
const configuration1 = createConfiguration();
const parsers1 = configuration1.parsers;
const unshift2 = parsers1.unshift;
const _default1 = new module_11310.default();
unshift2(_default1);
const chrono2 = new Chrono(configuration1);
const chrono1 = new require("module_11182").Chrono(createConfiguration());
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
export const hans = chrono;
export const casual = chrono2;
export const strict = chrono1;
