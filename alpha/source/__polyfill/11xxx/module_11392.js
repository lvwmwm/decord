// Module ID: 11392
// Function ID: 11393
// Dependencies: [11393, 11395, 11397, 11398, 11399, 11400, 11401, 11402, 11403, 11404, 11405, 11261, 11268, 11270, 11294, 11406, 11301]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11392
import _mod11294 from "module_11294" /* 11294 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11301 */;
import _mod11393 from "module_11393" /* 11393 */;
import _mod11395 from "module_11395" /* 11395 */;
import _mod11397 from "module_11397" /* 11397 */;
import _mod11398 from "module_11398" /* 11398 */;
import _mod11399 from "module_11399" /* 11399 */;
import _mod11400 from "module_11400" /* 11400 */;
import _mod11401 from "module_11401" /* 11401 */;
import _mod11402 from "module_11402" /* 11402 */;
import _mod11403 from "module_11403" /* 11403 */;
import _mod11404 from "module_11404" /* 11404 */;
import _mod11405 from "module_11405" /* 11405 */;
import _mod11406 from "module_11406" /* 11406 */;
import { Chrono } from "module_11261" /* 11261 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  if (flag === undefined) {
    flag = true;
  }
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11294.default(true), , , , , ];
  new module_11294.default(true);
  items[1] = new module_11393.default();
  new module_11393.default();
  items[2] = new module_11395.default();
  new module_11395.default();
  items[3] = new module_11404.default();
  new module_11404.default();
  items[4] = new module_11398.default(flag);
  new module_11398.default(flag);
  items[5] = new module_11399.default();
  new module_11399.default();
  items1 = [new module_11401.default(), ];
  new module_11401.default();
  items1[1] = new module_11400.default();
  new module_11400.default();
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
  const tmp = createConfiguration(false);
  const parsers = tmp.parsers;
  const unshift = parsers.unshift;
  const _default = new module_11402.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11403.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11397.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11405.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11406.default();
  unshift5(_default4);
  return tmp;
}
const module_11393 = fn(_mod11393);
const module_11395 = fn(_mod11395);
const module_11397 = fn(_mod11397);
const module_11398 = fn(_mod11398);
const module_11399 = fn(_mod11399);
const module_11400 = fn(_mod11400);
const module_11401 = fn(_mod11401);
const module_11402 = fn(_mod11402);
const module_11403 = fn(_mod11403);
const module_11404 = fn(_mod11404);
const module_11405 = fn(_mod11405);
const module_11294 = fn(_mod11294);
const module_11406 = fn(_mod11406);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11402.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11403.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11397.default();
unshift3(_default2);
let parsers3 = configuration.parsers;
let unshift4 = parsers3.unshift;
let _default3 = new module_11405.default();
unshift4(_default3);
let parsers4 = configuration.parsers;
let unshift5 = parsers4.unshift;
let _default4 = new module_11406.default();
unshift5(_default4);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11261").Chrono(createConfiguration(true));
const Chrono_export = require("module_11261").Chrono;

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
