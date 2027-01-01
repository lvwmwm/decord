// Module ID: 12055
// Function ID: 12056
// Dependencies: [12056, 12058, 12060, 12061, 12062, 12063, 12064, 12065, 12066, 12067, 12068, 11899, 11906, 11908, 11932, 12069, 11944, 11939]
// Exports: createCasualConfiguration, parse, parseDate

// Module 12055
import _mod11932 from "module_11932" /* 11932 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11939 */;
import _mod11944 from "module_11944" /* 11944 */;
import _mod12056 from "module_12056" /* 12056 */;
import _mod12058 from "module_12058" /* 12058 */;
import _mod12060 from "module_12060" /* 12060 */;
import _mod12061 from "module_12061" /* 12061 */;
import _mod12062 from "module_12062" /* 12062 */;
import _mod12063 from "module_12063" /* 12063 */;
import _mod12064 from "module_12064" /* 12064 */;
import _mod12065 from "module_12065" /* 12065 */;
import _mod12066 from "module_12066" /* 12066 */;
import _mod12067 from "module_12067" /* 12067 */;
import _mod12068 from "module_12068" /* 12068 */;
import _mod12069 from "module_12069" /* 12069 */;
import { Chrono } from "module_11899" /* 11899 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11944.default(), , , , , , ];
  new module_11944.default();
  items[1] = new module_11932.default(true);
  new module_11932.default(true);
  items[2] = new module_12056.default();
  new module_12056.default();
  items[3] = new module_12058.default();
  new module_12058.default();
  items[4] = new module_12067.default();
  new module_12067.default();
  items[5] = new module_12061.default(flag);
  new module_12061.default(flag);
  items[6] = new module_12062.default();
  new module_12062.default();
  items1 = [new module_12064.default(), ];
  new module_12064.default();
  items1[1] = new module_12063.default();
  new module_12063.default();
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
  const _default = new module_12065.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_12066.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_12060.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_12068.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_12069.default();
  unshift5(_default4);
  return tmp;
}
const module_12056 = fn(_mod12056);
const module_12058 = fn(_mod12058);
const module_12060 = fn(_mod12060);
const module_12061 = fn(_mod12061);
const module_12062 = fn(_mod12062);
const module_12063 = fn(_mod12063);
const module_12064 = fn(_mod12064);
const module_12065 = fn(_mod12065);
const module_12066 = fn(_mod12066);
const module_12067 = fn(_mod12067);
const module_12068 = fn(_mod12068);
const module_11932 = fn(_mod11932);
const module_12069 = fn(_mod12069);
const module_11944 = fn(_mod11944);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_12065.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_12066.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_12060.default();
unshift3(_default2);
let parsers3 = configuration.parsers;
let unshift4 = parsers3.unshift;
let _default3 = new module_12068.default();
unshift4(_default3);
let parsers4 = configuration.parsers;
let unshift5 = parsers4.unshift;
let _default4 = new module_12069.default();
unshift5(_default4);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11899").Chrono(createConfiguration(true));
const Chrono_export = require("module_11899").Chrono;

export { createCasualConfiguration };
export { createConfiguration };
export function parse(arg0, arg1, arg2) {
  const casual = exports.casual;
  return casual.parse(arg0, arg1, arg2);
}
export function parseDate(arg0, arg1, arg2) {
  const casual = exports.casual;
  return casual.parseDate(arg0, arg1, arg2);
}
export { Chrono_export as Chrono };
export const ParsingResult = require("ReferenceWithTimezone").ParsingResult;
export const ParsingComponents = require("ReferenceWithTimezone").ParsingComponents;
export const ReferenceWithTimezone = require("ReferenceWithTimezone").ReferenceWithTimezone;
export const Meridiem = require("Meridiem").Meridiem;
export const Weekday = require("Meridiem").Weekday;
export const casual = chrono;
export const strict = chrono1;
