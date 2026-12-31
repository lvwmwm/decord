// Module ID: 12014
// Function ID: 12015
// Dependencies: [11930, 11888, 11895, 11897, 12005, 12006, 12008, 12009, 12010, 12011, 12012, 12013, 11928]
// Exports: createCasualConfiguration, parse, parseDate

// Module 12014
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11928 */;
import _mod11930 from "module_11930" /* 11930 */;
import _mod12005 from "module_12005" /* 12005 */;
import _mod12006 from "module_12006" /* 12006 */;
import _mod12008 from "module_12008" /* 12008 */;
import _mod12009 from "module_12009" /* 12009 */;
import _mod12010 from "module_12010" /* 12010 */;
import _mod12011 from "module_12011" /* 12011 */;
import _mod12012 from "module_12012" /* 12012 */;
import _mod12013 from "module_12013" /* 12013 */;
import { Chrono } from "module_11888" /* 11888 */;

const require = globalThis.__r;

function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_12006.default(), , , , ];
  new module_12006.default();
  items[1] = new module_12009.default();
  new module_12009.default();
  items[2] = new module_12011.default();
  new module_12011.default();
  items[3] = new module_12010.default();
  new module_12010.default();
  items[4] = new module_12008.default();
  new module_12008.default();
  items1 = [new module_12012.default(), ];
  new module_12012.default();
  items1[1] = new module_12013.default();
  new module_12013.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11930.default));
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
  const _default = new module_12005.default();
  unshift(_default);
  return tmp;
}
const module_11930 = fn(_mod11930);
const module_12005 = fn(_mod12005);
const module_12006 = fn(_mod12006);
const module_12008 = fn(_mod12008);
const module_12009 = fn(_mod12009);
const module_12010 = fn(_mod12010);
const module_12011 = fn(_mod12011);
const module_12012 = fn(_mod12012);
const module_12013 = fn(_mod12013);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_12005.default();
unshift(_default);
const chrono = new Chrono(configuration);
const configuration1 = createConfiguration();
const parsers1 = configuration1.parsers;
const unshift2 = parsers1.unshift;
const _default1 = new module_12005.default();
unshift2(_default1);
const chrono2 = new Chrono(configuration1);
const chrono1 = new require("module_11888").Chrono(createConfiguration());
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
export const hant = chrono;
export const casual = chrono2;
export const strict = chrono1;
