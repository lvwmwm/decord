// Module ID: 11830
// Function ID: 11831
// Dependencies: [11745, 11703, 11710, 11712, 11831, 11814, 11816, 11817, 11818, 11819, 11832, 11833, 11743]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11830
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11743 */;
import _mod11745 from "module_11745" /* 11745 */;
import _mod11814 from "module_11814" /* 11814 */;
import _mod11816 from "module_11816" /* 11816 */;
import _mod11817 from "module_11817" /* 11817 */;
import _mod11818 from "module_11818" /* 11818 */;
import _mod11819 from "module_11819" /* 11819 */;
import _mod11831 from "module_11831" /* 11831 */;
import _mod11832 from "module_11832" /* 11832 */;
import _mod11833 from "module_11833" /* 11833 */;
import { Chrono } from "module_11703" /* 11703 */;

const require = globalThis.__r;

function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11814.default(), , , , ];
  new module_11814.default();
  items[1] = new module_11817.default();
  new module_11817.default();
  items[2] = new module_11819.default();
  new module_11819.default();
  items[3] = new module_11818.default();
  new module_11818.default();
  items[4] = new module_11816.default();
  new module_11816.default();
  items1 = [new module_11832.default(), ];
  new module_11832.default();
  items1[1] = new module_11833.default();
  new module_11833.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11745.default));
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
  const _default = new module_11831.default();
  unshift(_default);
  return tmp;
}
const module_11745 = fn(_mod11745);
const module_11831 = fn(_mod11831);
const module_11814 = fn(_mod11814);
const module_11816 = fn(_mod11816);
const module_11817 = fn(_mod11817);
const module_11818 = fn(_mod11818);
const module_11819 = fn(_mod11819);
const module_11832 = fn(_mod11832);
const module_11833 = fn(_mod11833);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11831.default();
unshift(_default);
const chrono = new Chrono(configuration);
const configuration1 = createConfiguration();
const parsers1 = configuration1.parsers;
const unshift2 = parsers1.unshift;
const _default1 = new module_11831.default();
unshift2(_default1);
const chrono2 = new Chrono(configuration1);
const chrono1 = new require("module_11703").Chrono(createConfiguration());
const Chrono_export = require("module_11703").Chrono;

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
