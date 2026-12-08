// Module ID: 11239
// Function ID: 11240
// Dependencies: [11192, 11199, 11201, 11225, 11237, 11240, 11241, 11243, 11244, 11245, 11246, 11247, 11248, 11249, 11250, 11232]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11239
import _mod11225 from "module_11225" /* 11225 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11232 */;
import _mod11237 from "module_11237" /* 11237 */;
import _mod11240 from "module_11240" /* 11240 */;
import _mod11241 from "module_11241" /* 11241 */;
import _mod11243 from "module_11243" /* 11243 */;
import _mod11244 from "module_11244" /* 11244 */;
import _mod11245 from "module_11245" /* 11245 */;
import _mod11246 from "module_11246" /* 11246 */;
import _mod11247 from "module_11247" /* 11247 */;
import _mod11248 from "module_11248" /* 11248 */;
import _mod11249 from "module_11249" /* 11249 */;
import _mod11250 from "module_11250" /* 11250 */;
import { Chrono } from "module_11192" /* 11192 */;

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
  items = [new module_11237.default(), , , , , , ];
  new module_11237.default();
  items[1] = new module_11225.default(flag2);
  new module_11225.default(flag2);
  items[2] = new module_11240.default();
  new module_11240.default();
  items[3] = new module_11243.default();
  new module_11243.default();
  items[4] = new module_11248.default();
  new module_11248.default();
  items[5] = new module_11241.default();
  new module_11241.default();
  items[6] = new module_11250.default();
  new module_11250.default();
  items1 = [new module_11244.default(), ];
  new module_11244.default();
  items1[1] = new module_11245.default();
  new module_11245.default();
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
  const _default = new module_11247.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11246.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11249.default();
  unshift3(_default2);
  return tmp;
}
const module_11225 = fn(_mod11225);
const module_11237 = fn(_mod11237);
const module_11240 = fn(_mod11240);
const module_11241 = fn(_mod11241);
const module_11243 = fn(_mod11243);
const module_11244 = fn(_mod11244);
const module_11245 = fn(_mod11245);
const module_11246 = fn(_mod11246);
const module_11247 = fn(_mod11247);
const module_11248 = fn(_mod11248);
const module_11249 = fn(_mod11249);
const module_11250 = fn(_mod11250);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11247.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11246.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11249.default();
unshift3(_default2);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11192").Chrono(createConfiguration(true));
const Chrono_export = require("module_11192").Chrono;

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
