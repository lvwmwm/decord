// Module ID: 11296
// Function ID: 11297
// Dependencies: [11249, 11256, 11258, 11282, 11294, 11297, 11298, 11300, 11301, 11302, 11303, 11304, 11305, 11306, 11307, 11289]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11296
import _mod11282 from "module_11282" /* 11282 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11289 */;
import _mod11294 from "module_11294" /* 11294 */;
import _mod11297 from "module_11297" /* 11297 */;
import _mod11298 from "module_11298" /* 11298 */;
import _mod11300 from "module_11300" /* 11300 */;
import _mod11301 from "module_11301" /* 11301 */;
import _mod11302 from "module_11302" /* 11302 */;
import _mod11303 from "module_11303" /* 11303 */;
import _mod11304 from "module_11304" /* 11304 */;
import _mod11305 from "module_11305" /* 11305 */;
import _mod11306 from "module_11306" /* 11306 */;
import _mod11307 from "module_11307" /* 11307 */;
import { Chrono } from "module_11249" /* 11249 */;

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
  items = [new module_11294.default(), , , , , , ];
  new module_11294.default();
  items[1] = new module_11282.default(flag2);
  new module_11282.default(flag2);
  items[2] = new module_11297.default();
  new module_11297.default();
  items[3] = new module_11300.default();
  new module_11300.default();
  items[4] = new module_11305.default();
  new module_11305.default();
  items[5] = new module_11298.default();
  new module_11298.default();
  items[6] = new module_11307.default();
  new module_11307.default();
  items1 = [new module_11301.default(), ];
  new module_11301.default();
  items1[1] = new module_11302.default();
  new module_11302.default();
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
  const _default = new module_11304.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11303.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11306.default();
  unshift3(_default2);
  return tmp;
}
const module_11282 = fn(_mod11282);
const module_11294 = fn(_mod11294);
const module_11297 = fn(_mod11297);
const module_11298 = fn(_mod11298);
const module_11300 = fn(_mod11300);
const module_11301 = fn(_mod11301);
const module_11302 = fn(_mod11302);
const module_11303 = fn(_mod11303);
const module_11304 = fn(_mod11304);
const module_11305 = fn(_mod11305);
const module_11306 = fn(_mod11306);
const module_11307 = fn(_mod11307);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11304.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11303.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11306.default();
unshift3(_default2);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11249").Chrono(createConfiguration(true));
const Chrono_export = require("module_11249").Chrono;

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
