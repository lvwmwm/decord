// Module ID: 10993
// Function ID: 10994
// Dependencies: [10934, 10941, 10943, 10994, 10995, 10967, 10996, 10997, 10998, 10999, 11001, 11002, 11003, 11004, 11005, 10974]
// Exports: createCasualConfiguration, parse, parseDate

// Module 10993
import _mod10967 from "module_10967" /* 10967 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 10974 */;
import _mod10994 from "module_10994" /* 10994 */;
import _mod10995 from "module_10995" /* 10995 */;
import _mod10996 from "module_10996" /* 10996 */;
import _mod10997 from "module_10997" /* 10997 */;
import _mod10998 from "module_10998" /* 10998 */;
import _mod10999 from "module_10999" /* 10999 */;
import _mod11001 from "module_11001" /* 11001 */;
import _mod11002 from "module_11002" /* 11002 */;
import _mod11003 from "module_11003" /* 11003 */;
import _mod11004 from "module_11004" /* 11004 */;
import _mod11005 from "module_11005" /* 11005 */;
import { Chrono } from "module_10934" /* 10934 */;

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
  items = [new module_10967.default(flag2), , , , , , ];
  new module_10967.default(flag2);
  items[1] = new module_11002.default();
  new module_11002.default();
  items[2] = new module_10996.default();
  new module_10996.default();
  items[3] = new module_11001.default();
  new module_11001.default();
  items[4] = new module_11003.default();
  new module_11003.default();
  items[5] = new module_11004.default();
  new module_11004.default();
  items[6] = new module_10999.default();
  new module_10999.default();
  items1 = [new module_10997.default(), ];
  new module_10997.default();
  items1[1] = new module_10998.default();
  new module_10998.default();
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
  const unshift = parsers.unshift;
  const _default = new module_10994.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_10995.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11005.default();
  unshift3(_default2);
  return tmp;
}
const module_10994 = fn(_mod10994);
const module_10995 = fn(_mod10995);
const module_10967 = fn(_mod10967);
const module_10996 = fn(_mod10996);
const module_10997 = fn(_mod10997);
const module_10998 = fn(_mod10998);
const module_10999 = fn(_mod10999);
const module_11001 = fn(_mod11001);
const module_11002 = fn(_mod11002);
const module_11003 = fn(_mod11003);
const module_11004 = fn(_mod11004);
const module_11005 = fn(_mod11005);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_10994.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_10995.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11005.default();
unshift3(_default2);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_10934").Chrono(createConfiguration(true));
const Chrono_export = require("module_10934").Chrono;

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
