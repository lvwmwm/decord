// Module ID: 11971
// Function ID: 11972
// Dependencies: [11972, 11974, 11975, 11976, 11977, 11978, 11979, 11899, 11906, 11908, 11980, 11981, 11945, 11939]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11971
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11939 */;
import _mod11945 from "module_11945" /* 11945 */;
import _mod11972 from "module_11972" /* 11972 */;
import _mod11974 from "module_11974" /* 11974 */;
import _mod11975 from "module_11975" /* 11975 */;
import _mod11976 from "module_11976" /* 11976 */;
import _mod11977 from "module_11977" /* 11977 */;
import _mod11978 from "module_11978" /* 11978 */;
import _mod11979 from "module_11979" /* 11979 */;
import _mod11980 from "module_11980" /* 11980 */;
import _mod11981 from "module_11981" /* 11981 */;
import { Chrono } from "module_11899" /* 11899 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  if (flag === undefined) {
    flag = true;
  }
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11972.default(), , , , ];
  new module_11972.default();
  items[1] = new module_11976.default();
  new module_11976.default();
  items[2] = new module_11981.default();
  new module_11981.default();
  items[3] = new module_11977.default();
  new module_11977.default();
  items[4] = new module_11978.default();
  new module_11978.default();
  items1 = [new module_11980.default(), , ];
  new module_11980.default();
  items1[1] = new module_11979.default();
  new module_11979.default();
  items1[2] = new module_11974.default();
  new module_11974.default();
  const result = includeCommonConfiguration(obj, flag);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11945.default));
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
  const _default = new module_11975.default();
  unshift(_default);
  return tmp;
}
const module_11972 = fn(_mod11972);
const module_11974 = fn(_mod11974);
const module_11975 = fn(_mod11975);
const module_11976 = fn(_mod11976);
const module_11977 = fn(_mod11977);
const module_11978 = fn(_mod11978);
const module_11979 = fn(_mod11979);
const module_11980 = fn(_mod11980);
const module_11981 = fn(_mod11981);
const module_11945 = fn(_mod11945);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11975.default();
unshift(_default);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11899").Chrono(createConfiguration(true));
const Chrono_export = require("module_11899").Chrono;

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
