// Module ID: 11270
// Function ID: 11271
// Dependencies: [11211, 11218, 11220, 11271, 11272, 11244, 11273, 11274, 11275, 11276, 11278, 11279, 11280, 11281, 11282, 11251]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11270
import _mod11244 from "module_11244" /* 11244 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11251 */;
import _mod11271 from "module_11271" /* 11271 */;
import _mod11272 from "module_11272" /* 11272 */;
import _mod11273 from "module_11273" /* 11273 */;
import _mod11274 from "module_11274" /* 11274 */;
import _mod11275 from "module_11275" /* 11275 */;
import _mod11276 from "module_11276" /* 11276 */;
import _mod11278 from "module_11278" /* 11278 */;
import _mod11279 from "module_11279" /* 11279 */;
import _mod11280 from "module_11280" /* 11280 */;
import _mod11281 from "module_11281" /* 11281 */;
import _mod11282 from "module_11282" /* 11282 */;
import { Chrono } from "module_11211" /* 11211 */;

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
  items = [new module_11244.default(flag2), , , , , , ];
  new module_11244.default(flag2);
  items[1] = new module_11279.default();
  new module_11279.default();
  items[2] = new module_11273.default();
  new module_11273.default();
  items[3] = new module_11278.default();
  new module_11278.default();
  items[4] = new module_11280.default();
  new module_11280.default();
  items[5] = new module_11281.default();
  new module_11281.default();
  items[6] = new module_11276.default();
  new module_11276.default();
  items1 = [new module_11274.default(), ];
  new module_11274.default();
  items1[1] = new module_11275.default();
  new module_11275.default();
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
  const _default = new module_11271.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11272.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11282.default();
  unshift3(_default2);
  return tmp;
}
const module_11271 = fn(_mod11271);
const module_11272 = fn(_mod11272);
const module_11244 = fn(_mod11244);
const module_11273 = fn(_mod11273);
const module_11274 = fn(_mod11274);
const module_11275 = fn(_mod11275);
const module_11276 = fn(_mod11276);
const module_11278 = fn(_mod11278);
const module_11279 = fn(_mod11279);
const module_11280 = fn(_mod11280);
const module_11281 = fn(_mod11281);
const module_11282 = fn(_mod11282);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11271.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11272.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11282.default();
unshift3(_default2);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11211").Chrono(createConfiguration(true));
const Chrono_export = require("module_11211").Chrono;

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
