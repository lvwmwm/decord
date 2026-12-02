// Module ID: 11006
// Function ID: 11007
// Dependencies: [11007, 11009, 11010, 11011, 11012, 11013, 11014, 10934, 10941, 10943, 11015, 11016, 10980, 10974]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11006
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 10974 */;
import _mod10980 from "module_10980" /* 10980 */;
import _mod11007 from "module_11007" /* 11007 */;
import _mod11009 from "module_11009" /* 11009 */;
import _mod11010 from "module_11010" /* 11010 */;
import _mod11011 from "module_11011" /* 11011 */;
import _mod11012 from "module_11012" /* 11012 */;
import _mod11013 from "module_11013" /* 11013 */;
import _mod11014 from "module_11014" /* 11014 */;
import _mod11015 from "module_11015" /* 11015 */;
import _mod11016 from "module_11016" /* 11016 */;
import { Chrono } from "module_10934" /* 10934 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  if (flag === undefined) {
    flag = true;
  }
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11007.default(), , , , ];
  new module_11007.default();
  items[1] = new module_11011.default();
  new module_11011.default();
  items[2] = new module_11016.default();
  new module_11016.default();
  items[3] = new module_11012.default();
  new module_11012.default();
  items[4] = new module_11013.default();
  new module_11013.default();
  items1 = [new module_11015.default(), , ];
  new module_11015.default();
  items1[1] = new module_11014.default();
  new module_11014.default();
  items1[2] = new module_11009.default();
  new module_11009.default();
  const result = includeCommonConfiguration(obj, flag);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_10980.default));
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
  const _default = new module_11010.default();
  unshift(_default);
  return tmp;
}
const module_11007 = fn(_mod11007);
const module_11009 = fn(_mod11009);
const module_11010 = fn(_mod11010);
const module_11011 = fn(_mod11011);
const module_11012 = fn(_mod11012);
const module_11013 = fn(_mod11013);
const module_11014 = fn(_mod11014);
const module_11015 = fn(_mod11015);
const module_11016 = fn(_mod11016);
const module_10980 = fn(_mod10980);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11010.default();
unshift(_default);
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
