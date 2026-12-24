// Module ID: 11827
// Function ID: 11828
// Dependencies: [11743, 11701, 11708, 11710, 11818, 11819, 11821, 11822, 11823, 11824, 11825, 11826, 11741]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11827
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11741 */;
import _mod11743 from "module_11743" /* 11743 */;
import _mod11818 from "module_11818" /* 11818 */;
import _mod11819 from "module_11819" /* 11819 */;
import _mod11821 from "module_11821" /* 11821 */;
import _mod11822 from "module_11822" /* 11822 */;
import _mod11823 from "module_11823" /* 11823 */;
import _mod11824 from "module_11824" /* 11824 */;
import _mod11825 from "module_11825" /* 11825 */;
import _mod11826 from "module_11826" /* 11826 */;
import { Chrono } from "module_11701" /* 11701 */;

const require = globalThis.__r;

function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11819.default(), , , , ];
  new module_11819.default();
  items[1] = new module_11822.default();
  new module_11822.default();
  items[2] = new module_11824.default();
  new module_11824.default();
  items[3] = new module_11823.default();
  new module_11823.default();
  items[4] = new module_11821.default();
  new module_11821.default();
  items1 = [new module_11825.default(), ];
  new module_11825.default();
  items1[1] = new module_11826.default();
  new module_11826.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11743.default));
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
  const _default = new module_11818.default();
  unshift(_default);
  return tmp;
}
const module_11743 = fn(_mod11743);
const module_11818 = fn(_mod11818);
const module_11819 = fn(_mod11819);
const module_11821 = fn(_mod11821);
const module_11822 = fn(_mod11822);
const module_11823 = fn(_mod11823);
const module_11824 = fn(_mod11824);
const module_11825 = fn(_mod11825);
const module_11826 = fn(_mod11826);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11818.default();
unshift(_default);
const chrono = new Chrono(configuration);
const configuration1 = createConfiguration();
const parsers1 = configuration1.parsers;
const unshift2 = parsers1.unshift;
const _default1 = new module_11818.default();
unshift2(_default1);
const chrono2 = new Chrono(configuration1);
const chrono1 = new require("module_11701").Chrono(createConfiguration());
const Chrono_export = require("module_11701").Chrono;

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
