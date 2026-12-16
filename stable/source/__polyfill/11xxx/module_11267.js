// Module ID: 11267
// Function ID: 11268
// Dependencies: [11184, 11191, 11193, 11217, 11268, 11270, 11271, 11272, 11273, 11274, 11275, 11224]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11267
import _mod11217 from "module_11217" /* 11217 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11224 */;
import _mod11268 from "module_11268" /* 11268 */;
import _mod11270 from "module_11270" /* 11270 */;
import _mod11271 from "module_11271" /* 11271 */;
import _mod11272 from "module_11272" /* 11272 */;
import _mod11273 from "module_11273" /* 11273 */;
import _mod11274 from "module_11274" /* 11274 */;
import _mod11275 from "module_11275" /* 11275 */;
import { Chrono } from "module_11184" /* 11184 */;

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
  items = [new module_11217.default(flag2), , , ];
  new module_11217.default(flag2);
  items[1] = new module_11268.default();
  new module_11268.default();
  items[2] = new module_11270.default();
  new module_11270.default();
  items[3] = new module_11273.default();
  new module_11273.default();
  items1 = [new module_11271.default(), ];
  new module_11271.default();
  items1[1] = new module_11272.default();
  new module_11272.default();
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
  const _default = new module_11274.default();
  push(_default);
  const parsers1 = tmp.parsers;
  const push2 = parsers1.push;
  const _default1 = new module_11275.default();
  push2(_default1);
  return tmp;
}
const module_11217 = fn(_mod11217);
const module_11268 = fn(_mod11268);
const module_11270 = fn(_mod11270);
const module_11271 = fn(_mod11271);
const module_11272 = fn(_mod11272);
const module_11273 = fn(_mod11273);
const module_11274 = fn(_mod11274);
const module_11275 = fn(_mod11275);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let push = parsers.push;
let _default = new module_11274.default();
push(_default);
let parsers1 = configuration.parsers;
let push2 = parsers1.push;
let _default1 = new module_11275.default();
push2(_default1);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11184").Chrono(createConfiguration(true));
const Chrono_export = require("module_11184").Chrono;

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
