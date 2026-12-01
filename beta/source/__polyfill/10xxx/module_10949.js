// Module ID: 10949
// Function ID: 10950
// Dependencies: [10950, 10952, 10953, 10954, 10955, 10956, 10957, 10877, 10884, 10886, 10958, 10959, 10923, 10917]
// Exports: createCasualConfiguration, parse, parseDate

// Module 10949
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 10917 */;
import _mod10923 from "module_10923" /* 10923 */;
import _mod10950 from "module_10950" /* 10950 */;
import _mod10952 from "module_10952" /* 10952 */;
import _mod10953 from "module_10953" /* 10953 */;
import _mod10954 from "module_10954" /* 10954 */;
import _mod10955 from "module_10955" /* 10955 */;
import _mod10956 from "module_10956" /* 10956 */;
import _mod10957 from "module_10957" /* 10957 */;
import _mod10958 from "module_10958" /* 10958 */;
import _mod10959 from "module_10959" /* 10959 */;
import { Chrono } from "module_10877" /* 10877 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  if (flag === undefined) {
    flag = true;
  }
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_10950.default(), , , , ];
  new module_10950.default();
  items[1] = new module_10954.default();
  new module_10954.default();
  items[2] = new module_10959.default();
  new module_10959.default();
  items[3] = new module_10955.default();
  new module_10955.default();
  items[4] = new module_10956.default();
  new module_10956.default();
  items1 = [new module_10958.default(), , ];
  new module_10958.default();
  items1[1] = new module_10957.default();
  new module_10957.default();
  items1[2] = new module_10952.default();
  new module_10952.default();
  const result = includeCommonConfiguration(obj, flag);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_10923.default));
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
  const _default = new module_10953.default();
  unshift(_default);
  return tmp;
}
const module_10950 = fn(_mod10950);
const module_10952 = fn(_mod10952);
const module_10953 = fn(_mod10953);
const module_10954 = fn(_mod10954);
const module_10955 = fn(_mod10955);
const module_10956 = fn(_mod10956);
const module_10957 = fn(_mod10957);
const module_10958 = fn(_mod10958);
const module_10959 = fn(_mod10959);
const module_10923 = fn(_mod10923);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_10953.default();
unshift(_default);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_10877").Chrono(createConfiguration(true));
const Chrono_export = require("module_10877").Chrono;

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
