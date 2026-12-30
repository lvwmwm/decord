// Module ID: 11850
// Function ID: 11851
// Dependencies: [11766, 11724, 11731, 11733, 11841, 11842, 11844, 11845, 11846, 11847, 11848, 11849, 11764]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11850
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11764 */;
import _mod11766 from "module_11766" /* 11766 */;
import _mod11841 from "module_11841" /* 11841 */;
import _mod11842 from "module_11842" /* 11842 */;
import _mod11844 from "module_11844" /* 11844 */;
import _mod11845 from "module_11845" /* 11845 */;
import _mod11846 from "module_11846" /* 11846 */;
import _mod11847 from "module_11847" /* 11847 */;
import _mod11848 from "module_11848" /* 11848 */;
import _mod11849 from "module_11849" /* 11849 */;
import { Chrono } from "module_11724" /* 11724 */;

const require = globalThis.__r;

function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11842.default(), , , , ];
  new module_11842.default();
  items[1] = new module_11845.default();
  new module_11845.default();
  items[2] = new module_11847.default();
  new module_11847.default();
  items[3] = new module_11846.default();
  new module_11846.default();
  items[4] = new module_11844.default();
  new module_11844.default();
  items1 = [new module_11848.default(), ];
  new module_11848.default();
  items1[1] = new module_11849.default();
  new module_11849.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11766.default));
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
  const _default = new module_11841.default();
  unshift(_default);
  return tmp;
}
const module_11766 = fn(_mod11766);
const module_11841 = fn(_mod11841);
const module_11842 = fn(_mod11842);
const module_11844 = fn(_mod11844);
const module_11845 = fn(_mod11845);
const module_11846 = fn(_mod11846);
const module_11847 = fn(_mod11847);
const module_11848 = fn(_mod11848);
const module_11849 = fn(_mod11849);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11841.default();
unshift(_default);
const chrono = new Chrono(configuration);
const configuration1 = createConfiguration();
const parsers1 = configuration1.parsers;
const unshift2 = parsers1.unshift;
const _default1 = new module_11841.default();
unshift2(_default1);
const chrono2 = new Chrono(configuration1);
const chrono1 = new require("module_11724").Chrono(createConfiguration());
const Chrono_export = require("module_11724").Chrono;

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
