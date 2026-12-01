// Module ID: 11003
// Function ID: 11004
// Dependencies: [10919, 10877, 10884, 10886, 10994, 10995, 10997, 10998, 10999, 11000, 11001, 11002, 10917]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11003
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 10917 */;
import _mod10919 from "module_10919" /* 10919 */;
import _mod10994 from "module_10994" /* 10994 */;
import _mod10995 from "module_10995" /* 10995 */;
import _mod10997 from "module_10997" /* 10997 */;
import _mod10998 from "module_10998" /* 10998 */;
import _mod10999 from "module_10999" /* 10999 */;
import _mod11000 from "module_11000" /* 11000 */;
import _mod11001 from "module_11001" /* 11001 */;
import _mod11002 from "module_11002" /* 11002 */;
import { Chrono } from "module_10877" /* 10877 */;

const require = globalThis.__r;

function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_10995.default(), , , , ];
  new module_10995.default();
  items[1] = new module_10998.default();
  new module_10998.default();
  items[2] = new module_11000.default();
  new module_11000.default();
  items[3] = new module_10999.default();
  new module_10999.default();
  items[4] = new module_10997.default();
  new module_10997.default();
  items1 = [new module_11001.default(), ];
  new module_11001.default();
  items1[1] = new module_11002.default();
  new module_11002.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_10919.default));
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
  const _default = new module_10994.default();
  unshift(_default);
  return tmp;
}
const module_10919 = fn(_mod10919);
const module_10994 = fn(_mod10994);
const module_10995 = fn(_mod10995);
const module_10997 = fn(_mod10997);
const module_10998 = fn(_mod10998);
const module_10999 = fn(_mod10999);
const module_11000 = fn(_mod11000);
const module_11001 = fn(_mod11001);
const module_11002 = fn(_mod11002);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_10994.default();
unshift(_default);
const chrono = new Chrono(configuration);
const configuration1 = createConfiguration();
const parsers1 = configuration1.parsers;
const unshift2 = parsers1.unshift;
const _default1 = new module_10994.default();
unshift2(_default1);
const chrono2 = new Chrono(configuration1);
const chrono1 = new require("module_10877").Chrono(createConfiguration());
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
export const hant = chrono;
export const casual = chrono2;
export const strict = chrono1;
