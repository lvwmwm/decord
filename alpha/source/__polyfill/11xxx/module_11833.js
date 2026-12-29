// Module ID: 11833
// Function ID: 11834
// Dependencies: [11748, 11706, 11713, 11715, 11834, 11817, 11819, 11820, 11821, 11822, 11835, 11836, 11746]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11833
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11746 */;
import _mod11748 from "module_11748" /* 11748 */;
import _mod11817 from "module_11817" /* 11817 */;
import _mod11819 from "module_11819" /* 11819 */;
import _mod11820 from "module_11820" /* 11820 */;
import _mod11821 from "module_11821" /* 11821 */;
import _mod11822 from "module_11822" /* 11822 */;
import _mod11834 from "module_11834" /* 11834 */;
import _mod11835 from "module_11835" /* 11835 */;
import _mod11836 from "module_11836" /* 11836 */;
import { Chrono } from "module_11706" /* 11706 */;

const require = globalThis.__r;

function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11817.default(), , , , ];
  new module_11817.default();
  items[1] = new module_11820.default();
  new module_11820.default();
  items[2] = new module_11822.default();
  new module_11822.default();
  items[3] = new module_11821.default();
  new module_11821.default();
  items[4] = new module_11819.default();
  new module_11819.default();
  items1 = [new module_11835.default(), ];
  new module_11835.default();
  items1[1] = new module_11836.default();
  new module_11836.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11748.default));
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
  const _default = new module_11834.default();
  unshift(_default);
  return tmp;
}
const module_11748 = fn(_mod11748);
const module_11834 = fn(_mod11834);
const module_11817 = fn(_mod11817);
const module_11819 = fn(_mod11819);
const module_11820 = fn(_mod11820);
const module_11821 = fn(_mod11821);
const module_11822 = fn(_mod11822);
const module_11835 = fn(_mod11835);
const module_11836 = fn(_mod11836);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11834.default();
unshift(_default);
const chrono = new Chrono(configuration);
const configuration1 = createConfiguration();
const parsers1 = configuration1.parsers;
const unshift2 = parsers1.unshift;
const _default1 = new module_11834.default();
unshift2(_default1);
const chrono2 = new Chrono(configuration1);
const chrono1 = new require("module_11706").Chrono(createConfiguration());
const Chrono_export = require("module_11706").Chrono;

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
