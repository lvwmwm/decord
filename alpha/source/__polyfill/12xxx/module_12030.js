// Module ID: 12030
// Function ID: 12031
// Dependencies: [12031, 12033, 12035, 12036, 12037, 12038, 12039, 12040, 12041, 12042, 12043, 11899, 11906, 11908, 11932, 12044, 11939]
// Exports: createCasualConfiguration, parse, parseDate

// Module 12030
import _mod11932 from "module_11932" /* 11932 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11939 */;
import _mod12031 from "module_12031" /* 12031 */;
import _mod12033 from "module_12033" /* 12033 */;
import _mod12035 from "module_12035" /* 12035 */;
import _mod12036 from "module_12036" /* 12036 */;
import _mod12037 from "module_12037" /* 12037 */;
import _mod12038 from "module_12038" /* 12038 */;
import _mod12039 from "module_12039" /* 12039 */;
import _mod12040 from "module_12040" /* 12040 */;
import _mod12041 from "module_12041" /* 12041 */;
import _mod12042 from "module_12042" /* 12042 */;
import _mod12043 from "module_12043" /* 12043 */;
import _mod12044 from "module_12044" /* 12044 */;
import { Chrono } from "module_11899" /* 11899 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  if (flag === undefined) {
    flag = true;
  }
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11932.default(true), , , , , ];
  new module_11932.default(true);
  items[1] = new module_12031.default();
  new module_12031.default();
  items[2] = new module_12033.default();
  new module_12033.default();
  items[3] = new module_12042.default();
  new module_12042.default();
  items[4] = new module_12036.default(flag);
  new module_12036.default(flag);
  items[5] = new module_12037.default();
  new module_12037.default();
  items1 = [new module_12039.default(), ];
  new module_12039.default();
  items1[1] = new module_12038.default();
  new module_12038.default();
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
  const _default = new module_12040.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_12041.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_12035.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_12043.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_12044.default();
  unshift5(_default4);
  return tmp;
}
const module_12031 = fn(_mod12031);
const module_12033 = fn(_mod12033);
const module_12035 = fn(_mod12035);
const module_12036 = fn(_mod12036);
const module_12037 = fn(_mod12037);
const module_12038 = fn(_mod12038);
const module_12039 = fn(_mod12039);
const module_12040 = fn(_mod12040);
const module_12041 = fn(_mod12041);
const module_12042 = fn(_mod12042);
const module_12043 = fn(_mod12043);
const module_11932 = fn(_mod11932);
const module_12044 = fn(_mod12044);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_12040.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_12041.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_12035.default();
unshift3(_default2);
let parsers3 = configuration.parsers;
let unshift4 = parsers3.unshift;
let _default3 = new module_12043.default();
unshift4(_default3);
let parsers4 = configuration.parsers;
let unshift5 = parsers4.unshift;
let _default4 = new module_12044.default();
unshift5(_default4);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11899").Chrono(createConfiguration(true));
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
export const casual = chrono;
export const strict = chrono1;
