// Module ID: 12025
// Function ID: 12026
// Dependencies: [11941, 11899, 11906, 11908, 12016, 12017, 12019, 12020, 12021, 12022, 12023, 12024, 11939]
// Exports: createCasualConfiguration, parse, parseDate

// Module 12025
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11939 */;
import _mod11941 from "module_11941" /* 11941 */;
import _mod12016 from "module_12016" /* 12016 */;
import _mod12017 from "module_12017" /* 12017 */;
import _mod12019 from "module_12019" /* 12019 */;
import _mod12020 from "module_12020" /* 12020 */;
import _mod12021 from "module_12021" /* 12021 */;
import _mod12022 from "module_12022" /* 12022 */;
import _mod12023 from "module_12023" /* 12023 */;
import _mod12024 from "module_12024" /* 12024 */;
import { Chrono } from "module_11899" /* 11899 */;

const require = globalThis.__r;

function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_12017.default(), , , , ];
  new module_12017.default();
  items[1] = new module_12020.default();
  new module_12020.default();
  items[2] = new module_12022.default();
  new module_12022.default();
  items[3] = new module_12021.default();
  new module_12021.default();
  items[4] = new module_12019.default();
  new module_12019.default();
  items1 = [new module_12023.default(), ];
  new module_12023.default();
  items1[1] = new module_12024.default();
  new module_12024.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11941.default));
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
const module_11941 = fn(_mod11941);
const module_12016 = fn(_mod12016);
const module_12017 = fn(_mod12017);
const module_12019 = fn(_mod12019);
const module_12020 = fn(_mod12020);
const module_12021 = fn(_mod12021);
const module_12022 = fn(_mod12022);
const module_12023 = fn(_mod12023);
const module_12024 = fn(_mod12024);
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
const chrono1 = new require("module_11899").Chrono(createConfiguration());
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
export const hant = chrono;
export const casual = chrono2;
export const strict = chrono1;
