// Module ID: 11153
// Function ID: 11154
// Dependencies: [11069, 11027, 11034, 11036, 11144, 11145, 11147, 11148, 11149, 11150, 11151, 11152, 11067]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11153
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11067 */;
import _mod11069 from "module_11069" /* 11069 */;
import _mod11144 from "module_11144" /* 11144 */;
import _mod11145 from "module_11145" /* 11145 */;
import _mod11147 from "module_11147" /* 11147 */;
import _mod11148 from "module_11148" /* 11148 */;
import _mod11149 from "module_11149" /* 11149 */;
import _mod11150 from "module_11150" /* 11150 */;
import _mod11151 from "module_11151" /* 11151 */;
import _mod11152 from "module_11152" /* 11152 */;
import { Chrono } from "module_11027" /* 11027 */;

const require = globalThis.__r;

function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11145.default(), , , , ];
  new module_11145.default();
  items[1] = new module_11148.default();
  new module_11148.default();
  items[2] = new module_11150.default();
  new module_11150.default();
  items[3] = new module_11149.default();
  new module_11149.default();
  items[4] = new module_11147.default();
  new module_11147.default();
  items1 = [new module_11151.default(), ];
  new module_11151.default();
  items1[1] = new module_11152.default();
  new module_11152.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11069.default));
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
  const _default = new module_11144.default();
  unshift(_default);
  return tmp;
}
const module_11069 = fn(_mod11069);
const module_11144 = fn(_mod11144);
const module_11145 = fn(_mod11145);
const module_11147 = fn(_mod11147);
const module_11148 = fn(_mod11148);
const module_11149 = fn(_mod11149);
const module_11150 = fn(_mod11150);
const module_11151 = fn(_mod11151);
const module_11152 = fn(_mod11152);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11144.default();
unshift(_default);
const chrono = new Chrono(configuration);
const configuration1 = createConfiguration();
const parsers1 = configuration1.parsers;
const unshift2 = parsers1.unshift;
const _default1 = new module_11144.default();
unshift2(_default1);
const chrono2 = new Chrono(configuration1);
const chrono1 = new require("module_11027").Chrono(createConfiguration());
const Chrono_export = require("module_11027").Chrono;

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
