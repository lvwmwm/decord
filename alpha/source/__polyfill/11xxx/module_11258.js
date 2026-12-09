// Module ID: 11258
// Function ID: 11259
// Dependencies: [11211, 11218, 11220, 11244, 11256, 11259, 11260, 11262, 11263, 11264, 11265, 11266, 11267, 11268, 11269, 11251]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11258
import _mod11244 from "module_11244" /* 11244 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11251 */;
import _mod11256 from "module_11256" /* 11256 */;
import _mod11259 from "module_11259" /* 11259 */;
import _mod11260 from "module_11260" /* 11260 */;
import _mod11262 from "module_11262" /* 11262 */;
import _mod11263 from "module_11263" /* 11263 */;
import _mod11264 from "module_11264" /* 11264 */;
import _mod11265 from "module_11265" /* 11265 */;
import _mod11266 from "module_11266" /* 11266 */;
import _mod11267 from "module_11267" /* 11267 */;
import _mod11268 from "module_11268" /* 11268 */;
import _mod11269 from "module_11269" /* 11269 */;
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
  items = [new module_11256.default(), , , , , , ];
  new module_11256.default();
  items[1] = new module_11244.default(flag2);
  new module_11244.default(flag2);
  items[2] = new module_11259.default();
  new module_11259.default();
  items[3] = new module_11262.default();
  new module_11262.default();
  items[4] = new module_11267.default();
  new module_11267.default();
  items[5] = new module_11260.default();
  new module_11260.default();
  items[6] = new module_11269.default();
  new module_11269.default();
  items1 = [new module_11263.default(), ];
  new module_11263.default();
  items1[1] = new module_11264.default();
  new module_11264.default();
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
  const _default = new module_11266.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11265.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11268.default();
  unshift3(_default2);
  return tmp;
}
const module_11244 = fn(_mod11244);
const module_11256 = fn(_mod11256);
const module_11259 = fn(_mod11259);
const module_11260 = fn(_mod11260);
const module_11262 = fn(_mod11262);
const module_11263 = fn(_mod11263);
const module_11264 = fn(_mod11264);
const module_11265 = fn(_mod11265);
const module_11266 = fn(_mod11266);
const module_11267 = fn(_mod11267);
const module_11268 = fn(_mod11268);
const module_11269 = fn(_mod11269);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11266.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11265.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11268.default();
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
