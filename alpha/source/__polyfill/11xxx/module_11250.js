// Module ID: 11250
// Function ID: 11251
// Dependencies: [11251, 11253, 11255, 11256, 11257, 11258, 11259, 11260, 11261, 11262, 11263, 11094, 11101, 11103, 11127, 11264, 11139, 11134]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11250
import _mod11127 from "module_11127" /* 11127 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11134 */;
import _mod11139 from "module_11139" /* 11139 */;
import _mod11251 from "module_11251" /* 11251 */;
import _mod11253 from "module_11253" /* 11253 */;
import _mod11255 from "module_11255" /* 11255 */;
import _mod11256 from "module_11256" /* 11256 */;
import _mod11257 from "module_11257" /* 11257 */;
import _mod11258 from "module_11258" /* 11258 */;
import _mod11259 from "module_11259" /* 11259 */;
import _mod11260 from "module_11260" /* 11260 */;
import _mod11261 from "module_11261" /* 11261 */;
import _mod11262 from "module_11262" /* 11262 */;
import _mod11263 from "module_11263" /* 11263 */;
import _mod11264 from "module_11264" /* 11264 */;
import { Chrono } from "module_11094" /* 11094 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11139.default(), , , , , , ];
  new module_11139.default();
  items[1] = new module_11127.default(true);
  new module_11127.default(true);
  items[2] = new module_11251.default();
  new module_11251.default();
  items[3] = new module_11253.default();
  new module_11253.default();
  items[4] = new module_11262.default();
  new module_11262.default();
  items[5] = new module_11256.default(flag);
  new module_11256.default(flag);
  items[6] = new module_11257.default();
  new module_11257.default();
  items1 = [new module_11259.default(), ];
  new module_11259.default();
  items1[1] = new module_11258.default();
  new module_11258.default();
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
  const _default = new module_11260.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11261.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11255.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11263.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11264.default();
  unshift5(_default4);
  return tmp;
}
const module_11251 = fn(_mod11251);
const module_11253 = fn(_mod11253);
const module_11255 = fn(_mod11255);
const module_11256 = fn(_mod11256);
const module_11257 = fn(_mod11257);
const module_11258 = fn(_mod11258);
const module_11259 = fn(_mod11259);
const module_11260 = fn(_mod11260);
const module_11261 = fn(_mod11261);
const module_11262 = fn(_mod11262);
const module_11263 = fn(_mod11263);
const module_11127 = fn(_mod11127);
const module_11264 = fn(_mod11264);
const module_11139 = fn(_mod11139);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11260.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11261.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11255.default();
unshift3(_default2);
let parsers3 = configuration.parsers;
let unshift4 = parsers3.unshift;
let _default3 = new module_11263.default();
unshift4(_default3);
let parsers4 = configuration.parsers;
let unshift5 = parsers4.unshift;
let _default4 = new module_11264.default();
unshift5(_default4);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11094").Chrono(createConfiguration(true));
const Chrono_export = require("module_11094").Chrono;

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
