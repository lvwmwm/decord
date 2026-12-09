// Module ID: 11062
// Function ID: 11063
// Dependencies: [10977, 10935, 10942, 10944, 11063, 11046, 11048, 11049, 11050, 11051, 11064, 11065, 10975]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11062
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 10975 */;
import _mod10977 from "module_10977" /* 10977 */;
import _mod11046 from "module_11046" /* 11046 */;
import _mod11048 from "module_11048" /* 11048 */;
import _mod11049 from "module_11049" /* 11049 */;
import _mod11050 from "module_11050" /* 11050 */;
import _mod11051 from "module_11051" /* 11051 */;
import _mod11063 from "module_11063" /* 11063 */;
import _mod11064 from "module_11064" /* 11064 */;
import _mod11065 from "module_11065" /* 11065 */;
import { Chrono } from "module_10935" /* 10935 */;

const require = globalThis.__r;

function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11046.default(), , , , ];
  new module_11046.default();
  items[1] = new module_11049.default();
  new module_11049.default();
  items[2] = new module_11051.default();
  new module_11051.default();
  items[3] = new module_11050.default();
  new module_11050.default();
  items[4] = new module_11048.default();
  new module_11048.default();
  items1 = [new module_11064.default(), ];
  new module_11064.default();
  items1[1] = new module_11065.default();
  new module_11065.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_10977.default));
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
  const _default = new module_11063.default();
  unshift(_default);
  return tmp;
}
const module_10977 = fn(_mod10977);
const module_11063 = fn(_mod11063);
const module_11046 = fn(_mod11046);
const module_11048 = fn(_mod11048);
const module_11049 = fn(_mod11049);
const module_11050 = fn(_mod11050);
const module_11051 = fn(_mod11051);
const module_11064 = fn(_mod11064);
const module_11065 = fn(_mod11065);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11063.default();
unshift(_default);
const chrono = new Chrono(configuration);
const configuration1 = createConfiguration();
const parsers1 = configuration1.parsers;
const unshift2 = parsers1.unshift;
const _default1 = new module_11063.default();
unshift2(_default1);
const chrono2 = new Chrono(configuration1);
const chrono1 = new require("module_10935").Chrono(createConfiguration());
const Chrono_export = require("module_10935").Chrono;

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
