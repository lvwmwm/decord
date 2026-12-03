// Module ID: 11158
// Function ID: 11159
// Dependencies: [11159, 11161, 11163, 11164, 11165, 11166, 11167, 11168, 11169, 11170, 11171, 11027, 11034, 11036, 11060, 11172, 11067]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11158
import _mod11060 from "module_11060" /* 11060 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11067 */;
import _mod11159 from "module_11159" /* 11159 */;
import _mod11161 from "module_11161" /* 11161 */;
import _mod11163 from "module_11163" /* 11163 */;
import _mod11164 from "module_11164" /* 11164 */;
import _mod11165 from "module_11165" /* 11165 */;
import _mod11166 from "module_11166" /* 11166 */;
import _mod11167 from "module_11167" /* 11167 */;
import _mod11168 from "module_11168" /* 11168 */;
import _mod11169 from "module_11169" /* 11169 */;
import _mod11170 from "module_11170" /* 11170 */;
import _mod11171 from "module_11171" /* 11171 */;
import _mod11172 from "module_11172" /* 11172 */;
import { Chrono } from "module_11027" /* 11027 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  if (flag === undefined) {
    flag = true;
  }
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11060.default(true), , , , , ];
  new module_11060.default(true);
  items[1] = new module_11159.default();
  new module_11159.default();
  items[2] = new module_11161.default();
  new module_11161.default();
  items[3] = new module_11170.default();
  new module_11170.default();
  items[4] = new module_11164.default(flag);
  new module_11164.default(flag);
  items[5] = new module_11165.default();
  new module_11165.default();
  items1 = [new module_11167.default(), ];
  new module_11167.default();
  items1[1] = new module_11166.default();
  new module_11166.default();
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
  const _default = new module_11168.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11169.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11163.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11171.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11172.default();
  unshift5(_default4);
  return tmp;
}
const module_11159 = fn(_mod11159);
const module_11161 = fn(_mod11161);
const module_11163 = fn(_mod11163);
const module_11164 = fn(_mod11164);
const module_11165 = fn(_mod11165);
const module_11166 = fn(_mod11166);
const module_11167 = fn(_mod11167);
const module_11168 = fn(_mod11168);
const module_11169 = fn(_mod11169);
const module_11170 = fn(_mod11170);
const module_11171 = fn(_mod11171);
const module_11060 = fn(_mod11060);
const module_11172 = fn(_mod11172);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11168.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11169.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11163.default();
unshift3(_default2);
let parsers3 = configuration.parsers;
let unshift4 = parsers3.unshift;
let _default3 = new module_11171.default();
unshift4(_default3);
let parsers4 = configuration.parsers;
let unshift5 = parsers4.unshift;
let _default4 = new module_11172.default();
unshift5(_default4);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11027").Chrono(createConfiguration(true));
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
export const casual = chrono;
export const strict = chrono1;
