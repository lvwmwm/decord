// Module ID: 11183
// Function ID: 11184
// Dependencies: [11184, 11186, 11188, 11189, 11190, 11191, 11192, 11193, 11194, 11195, 11196, 11027, 11034, 11036, 11060, 11197, 11072, 11067]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11183
import _mod11060 from "module_11060" /* 11060 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11067 */;
import _mod11072 from "module_11072" /* 11072 */;
import _mod11184 from "module_11184" /* 11184 */;
import _mod11186 from "module_11186" /* 11186 */;
import _mod11188 from "module_11188" /* 11188 */;
import _mod11189 from "module_11189" /* 11189 */;
import _mod11190 from "module_11190" /* 11190 */;
import _mod11191 from "module_11191" /* 11191 */;
import _mod11192 from "module_11192" /* 11192 */;
import _mod11193 from "module_11193" /* 11193 */;
import _mod11194 from "module_11194" /* 11194 */;
import _mod11195 from "module_11195" /* 11195 */;
import _mod11196 from "module_11196" /* 11196 */;
import _mod11197 from "module_11197" /* 11197 */;
import { Chrono } from "module_11027" /* 11027 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11072.default(), , , , , , ];
  new module_11072.default();
  items[1] = new module_11060.default(true);
  new module_11060.default(true);
  items[2] = new module_11184.default();
  new module_11184.default();
  items[3] = new module_11186.default();
  new module_11186.default();
  items[4] = new module_11195.default();
  new module_11195.default();
  items[5] = new module_11189.default(flag);
  new module_11189.default(flag);
  items[6] = new module_11190.default();
  new module_11190.default();
  items1 = [new module_11192.default(), ];
  new module_11192.default();
  items1[1] = new module_11191.default();
  new module_11191.default();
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
  const _default = new module_11193.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11194.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11188.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11196.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11197.default();
  unshift5(_default4);
  return tmp;
}
const module_11184 = fn(_mod11184);
const module_11186 = fn(_mod11186);
const module_11188 = fn(_mod11188);
const module_11189 = fn(_mod11189);
const module_11190 = fn(_mod11190);
const module_11191 = fn(_mod11191);
const module_11192 = fn(_mod11192);
const module_11193 = fn(_mod11193);
const module_11194 = fn(_mod11194);
const module_11195 = fn(_mod11195);
const module_11196 = fn(_mod11196);
const module_11060 = fn(_mod11060);
const module_11197 = fn(_mod11197);
const module_11072 = fn(_mod11072);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11193.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11194.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11188.default();
unshift3(_default2);
let parsers3 = configuration.parsers;
let unshift4 = parsers3.unshift;
let _default3 = new module_11196.default();
unshift4(_default3);
let parsers4 = configuration.parsers;
let unshift5 = parsers4.unshift;
let _default4 = new module_11197.default();
unshift5(_default4);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11027").Chrono(createConfiguration(true));
const Chrono_export = require("module_11027").Chrono;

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
