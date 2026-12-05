// Module ID: 11301
// Function ID: 11302
// Dependencies: [11302, 11304, 11306, 11307, 11308, 11309, 11310, 11311, 11312, 11313, 11314, 11145, 11152, 11154, 11178, 11315, 11190, 11185]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11301
import _mod11178 from "module_11178" /* 11178 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11185 */;
import _mod11190 from "module_11190" /* 11190 */;
import _mod11302 from "module_11302" /* 11302 */;
import _mod11304 from "module_11304" /* 11304 */;
import _mod11306 from "module_11306" /* 11306 */;
import _mod11307 from "module_11307" /* 11307 */;
import _mod11308 from "module_11308" /* 11308 */;
import _mod11309 from "module_11309" /* 11309 */;
import _mod11310 from "module_11310" /* 11310 */;
import _mod11311 from "module_11311" /* 11311 */;
import _mod11312 from "module_11312" /* 11312 */;
import _mod11313 from "module_11313" /* 11313 */;
import _mod11314 from "module_11314" /* 11314 */;
import _mod11315 from "module_11315" /* 11315 */;
import { Chrono } from "module_11145" /* 11145 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11190.default(), , , , , , ];
  new module_11190.default();
  items[1] = new module_11178.default(true);
  new module_11178.default(true);
  items[2] = new module_11302.default();
  new module_11302.default();
  items[3] = new module_11304.default();
  new module_11304.default();
  items[4] = new module_11313.default();
  new module_11313.default();
  items[5] = new module_11307.default(flag);
  new module_11307.default(flag);
  items[6] = new module_11308.default();
  new module_11308.default();
  items1 = [new module_11310.default(), ];
  new module_11310.default();
  items1[1] = new module_11309.default();
  new module_11309.default();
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
  const _default = new module_11311.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11312.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11306.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11314.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11315.default();
  unshift5(_default4);
  return tmp;
}
const module_11302 = fn(_mod11302);
const module_11304 = fn(_mod11304);
const module_11306 = fn(_mod11306);
const module_11307 = fn(_mod11307);
const module_11308 = fn(_mod11308);
const module_11309 = fn(_mod11309);
const module_11310 = fn(_mod11310);
const module_11311 = fn(_mod11311);
const module_11312 = fn(_mod11312);
const module_11313 = fn(_mod11313);
const module_11314 = fn(_mod11314);
const module_11178 = fn(_mod11178);
const module_11315 = fn(_mod11315);
const module_11190 = fn(_mod11190);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11311.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11312.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11306.default();
unshift3(_default2);
let parsers3 = configuration.parsers;
let unshift4 = parsers3.unshift;
let _default3 = new module_11314.default();
unshift4(_default3);
let parsers4 = configuration.parsers;
let unshift5 = parsers4.unshift;
let _default4 = new module_11315.default();
unshift5(_default4);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11145").Chrono(createConfiguration(true));
const Chrono_export = require("module_11145").Chrono;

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
