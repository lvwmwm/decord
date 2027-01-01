// Module ID: 11991
// Function ID: 11992
// Dependencies: [11899, 11906, 11908, 11992, 11993, 11994, 11995, 11932, 11996, 11998, 11999, 12000, 12001, 12002, 12003, 12004, 12005, 12006, 12007, 12008, 11939]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11991
import _mod11932 from "module_11932" /* 11932 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11939 */;
import _mod11992 from "module_11992" /* 11992 */;
import _mod11993 from "module_11993" /* 11993 */;
import _mod11994 from "module_11994" /* 11994 */;
import _mod11995 from "module_11995" /* 11995 */;
import _mod11996 from "module_11996" /* 11996 */;
import _mod11998 from "module_11998" /* 11998 */;
import _mod11999 from "module_11999" /* 11999 */;
import _mod12000 from "module_12000" /* 12000 */;
import _mod12001 from "module_12001" /* 12001 */;
import _mod12002 from "module_12002" /* 12002 */;
import _mod12003 from "module_12003" /* 12003 */;
import _mod12004 from "module_12004" /* 12004 */;
import _mod12005 from "module_12005" /* 12005 */;
import _mod12006 from "module_12006" /* 12006 */;
import _mod12007 from "module_12007" /* 12007 */;
import _mod12008 from "module_12008" /* 12008 */;

const require = globalThis.__r;

function createConfiguration(flag) {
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
  items = [new module_11932.default(flag2), , , , , , , , , ];
  new module_11932.default(flag2);
  items[1] = new module_11996.default();
  new module_11996.default();
  items[2] = new module_11999.default();
  new module_11999.default();
  items[3] = new module_12000.default();
  new module_12000.default();
  items[4] = new module_11998.default();
  new module_11998.default();
  items[5] = new module_12003.default();
  new module_12003.default();
  items[6] = new module_12001.default();
  new module_12001.default();
  items[7] = new module_12002.default(flag);
  new module_12002.default(flag);
  items[8] = new module_12007.default(flag);
  new module_12007.default(flag);
  items[9] = new module_12008.default(flag);
  new module_12008.default(flag);
  items1 = [new module_11993.default(), ];
  new module_11993.default();
  items1[1] = new module_11992.default();
  new module_11992.default();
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
  const _default = new module_11994.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11995.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_12004.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_12000.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_12006.default();
  unshift5(_default4);
  const parsers5 = tmp.parsers;
  const unshift6 = parsers5.unshift;
  const _default5 = new module_12005.default();
  unshift6(_default5);
  return tmp;
}
const module_11992 = fn(_mod11992);
const module_11993 = fn(_mod11993);
const module_11994 = fn(_mod11994);
const module_11995 = fn(_mod11995);
const module_11932 = fn(_mod11932);
const module_11996 = fn(_mod11996);
const module_11998 = fn(_mod11998);
const module_11999 = fn(_mod11999);
const module_12000 = fn(_mod12000);
const module_12001 = fn(_mod12001);
const module_12002 = fn(_mod12002);
const module_12003 = fn(_mod12003);
const module_12004 = fn(_mod12004);
const module_12005 = fn(_mod12005);
const module_12006 = fn(_mod12006);
const module_12007 = fn(_mod12007);
const module_12008 = fn(_mod12008);
const chrono = new require("module_11899").Chrono(createCasualConfiguration());
const chrono1 = new require("module_11899").Chrono(createConfiguration(true));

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
export const Chrono = require("module_11899").Chrono;
export const ParsingResult = require("ReferenceWithTimezone").ParsingResult;
export const ParsingComponents = require("ReferenceWithTimezone").ParsingComponents;
export const ReferenceWithTimezone = require("ReferenceWithTimezone").ReferenceWithTimezone;
export const Meridiem = require("Meridiem").Meridiem;
export const Weekday = require("Meridiem").Weekday;
export const casual = chrono;
export const strict = chrono1;
