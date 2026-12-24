// Module ID: 11773
// Function ID: 11774
// Dependencies: [11774, 11776, 11777, 11778, 11779, 11780, 11781, 11701, 11708, 11710, 11782, 11783, 11747, 11741]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11773
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11741 */;
import _mod11747 from "module_11747" /* 11747 */;
import _mod11774 from "module_11774" /* 11774 */;
import _mod11776 from "module_11776" /* 11776 */;
import _mod11777 from "module_11777" /* 11777 */;
import _mod11778 from "module_11778" /* 11778 */;
import _mod11779 from "module_11779" /* 11779 */;
import _mod11780 from "module_11780" /* 11780 */;
import _mod11781 from "module_11781" /* 11781 */;
import _mod11782 from "module_11782" /* 11782 */;
import _mod11783 from "module_11783" /* 11783 */;
import { Chrono } from "module_11701" /* 11701 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  if (flag === undefined) {
    flag = true;
  }
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11774.default(), , , , ];
  new module_11774.default();
  items[1] = new module_11778.default();
  new module_11778.default();
  items[2] = new module_11783.default();
  new module_11783.default();
  items[3] = new module_11779.default();
  new module_11779.default();
  items[4] = new module_11780.default();
  new module_11780.default();
  items1 = [new module_11782.default(), , ];
  new module_11782.default();
  items1[1] = new module_11781.default();
  new module_11781.default();
  items1[2] = new module_11776.default();
  new module_11776.default();
  const result = includeCommonConfiguration(obj, flag);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11747.default));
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
  const tmp = createConfiguration(false);
  const parsers = tmp.parsers;
  const unshift = parsers.unshift;
  const _default = new module_11777.default();
  unshift(_default);
  return tmp;
}
const module_11774 = fn(_mod11774);
const module_11776 = fn(_mod11776);
const module_11777 = fn(_mod11777);
const module_11778 = fn(_mod11778);
const module_11779 = fn(_mod11779);
const module_11780 = fn(_mod11780);
const module_11781 = fn(_mod11781);
const module_11782 = fn(_mod11782);
const module_11783 = fn(_mod11783);
const module_11747 = fn(_mod11747);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11777.default();
unshift(_default);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11701").Chrono(createConfiguration(true));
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
export const casual = chrono;
export const strict = chrono1;
