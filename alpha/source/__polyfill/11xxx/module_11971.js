// Module ID: 11971
// Function ID: 11972
// Dependencies: [11888, 11895, 11897, 11921, 11972, 11974, 11975, 11976, 11977, 11978, 11979, 11928]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11971
import _mod11921 from "module_11921" /* 11921 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11928 */;
import _mod11972 from "module_11972" /* 11972 */;
import _mod11974 from "module_11974" /* 11974 */;
import _mod11975 from "module_11975" /* 11975 */;
import _mod11976 from "module_11976" /* 11976 */;
import _mod11977 from "module_11977" /* 11977 */;
import _mod11978 from "module_11978" /* 11978 */;
import _mod11979 from "module_11979" /* 11979 */;
import { Chrono } from "module_11888" /* 11888 */;

const require = globalThis.__r;

function createConfiguration(flag, arg1) {
  let items;
  let items1;
  if (flag === undefined) {
    flag = true;
  }
  let flag2 = arg1;
  if (arg1 === undefined) {
    flag2 = true;
  }
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11921.default(flag2), , , ];
  new module_11921.default(flag2);
  items[1] = new module_11972.default();
  new module_11972.default();
  items[2] = new module_11974.default();
  new module_11974.default();
  items[3] = new module_11977.default();
  new module_11977.default();
  items1 = [new module_11975.default(), ];
  new module_11975.default();
  items1[1] = new module_11976.default();
  new module_11976.default();
  return includeCommonConfiguration(obj, flag);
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
  let flag = arg0;
  if (arg0 === undefined) {
    flag = true;
  }
  const tmp = createConfiguration(false, flag);
  const parsers = tmp.parsers;
  const push = parsers.push;
  const _default = new module_11978.default();
  push(_default);
  const parsers1 = tmp.parsers;
  const push2 = parsers1.push;
  const _default1 = new module_11979.default();
  push2(_default1);
  return tmp;
}
const module_11921 = fn(_mod11921);
const module_11972 = fn(_mod11972);
const module_11974 = fn(_mod11974);
const module_11975 = fn(_mod11975);
const module_11976 = fn(_mod11976);
const module_11977 = fn(_mod11977);
const module_11978 = fn(_mod11978);
const module_11979 = fn(_mod11979);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let push = parsers.push;
let _default = new module_11978.default();
push(_default);
let parsers1 = configuration.parsers;
let push2 = parsers1.push;
let _default1 = new module_11979.default();
push2(_default1);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11888").Chrono(createConfiguration(true));
const Chrono_export = require("module_11888").Chrono;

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
