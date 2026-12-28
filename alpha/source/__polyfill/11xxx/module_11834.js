// Module ID: 11834
// Function ID: 11835
// Dependencies: [11749, 11707, 11714, 11716, 11835, 11818, 11820, 11821, 11822, 11823, 11836, 11837, 11747]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11834
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11747 */;
import _mod11749 from "module_11749" /* 11749 */;
import _mod11818 from "module_11818" /* 11818 */;
import _mod11820 from "module_11820" /* 11820 */;
import _mod11821 from "module_11821" /* 11821 */;
import _mod11822 from "module_11822" /* 11822 */;
import _mod11823 from "module_11823" /* 11823 */;
import _mod11835 from "module_11835" /* 11835 */;
import _mod11836 from "module_11836" /* 11836 */;
import _mod11837 from "module_11837" /* 11837 */;
import { Chrono } from "module_11707" /* 11707 */;

const require = globalThis.__r;

function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11818.default(), , , , ];
  new module_11818.default();
  items[1] = new module_11821.default();
  new module_11821.default();
  items[2] = new module_11823.default();
  new module_11823.default();
  items[3] = new module_11822.default();
  new module_11822.default();
  items[4] = new module_11820.default();
  new module_11820.default();
  items1 = [new module_11836.default(), ];
  new module_11836.default();
  items1[1] = new module_11837.default();
  new module_11837.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11749.default));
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
  const _default = new module_11835.default();
  unshift(_default);
  return tmp;
}
const module_11749 = fn(_mod11749);
const module_11835 = fn(_mod11835);
const module_11818 = fn(_mod11818);
const module_11820 = fn(_mod11820);
const module_11821 = fn(_mod11821);
const module_11822 = fn(_mod11822);
const module_11823 = fn(_mod11823);
const module_11836 = fn(_mod11836);
const module_11837 = fn(_mod11837);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11835.default();
unshift(_default);
const chrono = new Chrono(configuration);
const configuration1 = createConfiguration();
const parsers1 = configuration1.parsers;
const unshift2 = parsers1.unshift;
const _default1 = new module_11835.default();
unshift2(_default1);
const chrono2 = new Chrono(configuration1);
const chrono1 = new require("module_11707").Chrono(createConfiguration());
const Chrono_export = require("module_11707").Chrono;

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
