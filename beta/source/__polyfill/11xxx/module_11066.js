// Module ID: 11066
// Function ID: 11067
// Dependencies: [11067, 11069, 11071, 11072, 11073, 11074, 11075, 11076, 11077, 11078, 11079, 10935, 10942, 10944, 10968, 11080, 10975]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11066
import _mod10968 from "module_10968" /* 10968 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 10975 */;
import _mod11067 from "module_11067" /* 11067 */;
import _mod11069 from "module_11069" /* 11069 */;
import _mod11071 from "module_11071" /* 11071 */;
import _mod11072 from "module_11072" /* 11072 */;
import _mod11073 from "module_11073" /* 11073 */;
import _mod11074 from "module_11074" /* 11074 */;
import _mod11075 from "module_11075" /* 11075 */;
import _mod11076 from "module_11076" /* 11076 */;
import _mod11077 from "module_11077" /* 11077 */;
import _mod11078 from "module_11078" /* 11078 */;
import _mod11079 from "module_11079" /* 11079 */;
import _mod11080 from "module_11080" /* 11080 */;
import { Chrono } from "module_10935" /* 10935 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  if (flag === undefined) {
    flag = true;
  }
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_10968.default(true), , , , , ];
  new module_10968.default(true);
  items[1] = new module_11067.default();
  new module_11067.default();
  items[2] = new module_11069.default();
  new module_11069.default();
  items[3] = new module_11078.default();
  new module_11078.default();
  items[4] = new module_11072.default(flag);
  new module_11072.default(flag);
  items[5] = new module_11073.default();
  new module_11073.default();
  items1 = [new module_11075.default(), ];
  new module_11075.default();
  items1[1] = new module_11074.default();
  new module_11074.default();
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
  const _default = new module_11076.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11077.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11071.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11079.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11080.default();
  unshift5(_default4);
  return tmp;
}
const module_11067 = fn(_mod11067);
const module_11069 = fn(_mod11069);
const module_11071 = fn(_mod11071);
const module_11072 = fn(_mod11072);
const module_11073 = fn(_mod11073);
const module_11074 = fn(_mod11074);
const module_11075 = fn(_mod11075);
const module_11076 = fn(_mod11076);
const module_11077 = fn(_mod11077);
const module_11078 = fn(_mod11078);
const module_11079 = fn(_mod11079);
const module_10968 = fn(_mod10968);
const module_11080 = fn(_mod11080);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11076.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11077.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11071.default();
unshift3(_default2);
let parsers3 = configuration.parsers;
let unshift4 = parsers3.unshift;
let _default3 = new module_11079.default();
unshift4(_default3);
let parsers4 = configuration.parsers;
let unshift5 = parsers4.unshift;
let _default4 = new module_11080.default();
unshift5(_default4);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_10935").Chrono(createConfiguration(true));
const Chrono_export = require("module_10935").Chrono;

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
