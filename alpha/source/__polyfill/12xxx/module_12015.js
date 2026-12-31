// Module ID: 12015
// Function ID: 12016
// Dependencies: [11930, 11888, 11895, 11897, 12016, 11999, 12001, 12002, 12003, 12004, 12017, 12018, 11928]
// Exports: createCasualConfiguration, parse, parseDate

// Module 12015
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11928 */;
import _mod11930 from "module_11930" /* 11930 */;
import _mod11999 from "module_11999" /* 11999 */;
import _mod12001 from "module_12001" /* 12001 */;
import _mod12002 from "module_12002" /* 12002 */;
import _mod12003 from "module_12003" /* 12003 */;
import _mod12004 from "module_12004" /* 12004 */;
import _mod12016 from "module_12016" /* 12016 */;
import _mod12017 from "module_12017" /* 12017 */;
import _mod12018 from "module_12018" /* 12018 */;
import { Chrono } from "module_11888" /* 11888 */;

const require = globalThis.__r;

function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11999.default(), , , , ];
  new module_11999.default();
  items[1] = new module_12002.default();
  new module_12002.default();
  items[2] = new module_12004.default();
  new module_12004.default();
  items[3] = new module_12003.default();
  new module_12003.default();
  items[4] = new module_12001.default();
  new module_12001.default();
  items1 = [new module_12017.default(), ];
  new module_12017.default();
  items1[1] = new module_12018.default();
  new module_12018.default();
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
  const _default = new module_12016.default();
  unshift(_default);
  return tmp;
}
const module_11930 = fn(_mod11930);
const module_12016 = fn(_mod12016);
const module_11999 = fn(_mod11999);
const module_12001 = fn(_mod12001);
const module_12002 = fn(_mod12002);
const module_12003 = fn(_mod12003);
const module_12004 = fn(_mod12004);
const module_12017 = fn(_mod12017);
const module_12018 = fn(_mod12018);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_12016.default();
unshift(_default);
const chrono = new Chrono(configuration);
const configuration1 = createConfiguration();
const parsers1 = configuration1.parsers;
const unshift2 = parsers1.unshift;
const _default1 = new module_12016.default();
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
export const hans = chrono;
export const casual = chrono2;
export const strict = chrono1;
