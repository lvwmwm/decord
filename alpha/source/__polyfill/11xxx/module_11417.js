// Module ID: 11417
// Function ID: 11418
// Dependencies: [11418, 11420, 11422, 11423, 11424, 11425, 11426, 11427, 11428, 11429, 11430, 11261, 11268, 11270, 11294, 11431, 11306, 11301]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11417
import _mod11294 from "module_11294" /* 11294 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11301 */;
import _mod11306 from "module_11306" /* 11306 */;
import _mod11418 from "module_11418" /* 11418 */;
import _mod11420 from "module_11420" /* 11420 */;
import _mod11422 from "module_11422" /* 11422 */;
import _mod11423 from "module_11423" /* 11423 */;
import _mod11424 from "module_11424" /* 11424 */;
import _mod11425 from "module_11425" /* 11425 */;
import _mod11426 from "module_11426" /* 11426 */;
import _mod11427 from "module_11427" /* 11427 */;
import _mod11428 from "module_11428" /* 11428 */;
import _mod11429 from "module_11429" /* 11429 */;
import _mod11430 from "module_11430" /* 11430 */;
import _mod11431 from "module_11431" /* 11431 */;
import { Chrono } from "module_11261" /* 11261 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11306.default(), , , , , , ];
  new module_11306.default();
  items[1] = new module_11294.default(true);
  new module_11294.default(true);
  items[2] = new module_11418.default();
  new module_11418.default();
  items[3] = new module_11420.default();
  new module_11420.default();
  items[4] = new module_11429.default();
  new module_11429.default();
  items[5] = new module_11423.default(flag);
  new module_11423.default(flag);
  items[6] = new module_11424.default();
  new module_11424.default();
  items1 = [new module_11426.default(), ];
  new module_11426.default();
  items1[1] = new module_11425.default();
  new module_11425.default();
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
  const _default = new module_11427.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11428.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11422.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11430.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11431.default();
  unshift5(_default4);
  return tmp;
}
const module_11418 = fn(_mod11418);
const module_11420 = fn(_mod11420);
const module_11422 = fn(_mod11422);
const module_11423 = fn(_mod11423);
const module_11424 = fn(_mod11424);
const module_11425 = fn(_mod11425);
const module_11426 = fn(_mod11426);
const module_11427 = fn(_mod11427);
const module_11428 = fn(_mod11428);
const module_11429 = fn(_mod11429);
const module_11430 = fn(_mod11430);
const module_11294 = fn(_mod11294);
const module_11431 = fn(_mod11431);
const module_11306 = fn(_mod11306);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11427.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11428.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11422.default();
unshift3(_default2);
let parsers3 = configuration.parsers;
let unshift4 = parsers3.unshift;
let _default3 = new module_11430.default();
unshift4(_default3);
let parsers4 = configuration.parsers;
let unshift5 = parsers4.unshift;
let _default4 = new module_11431.default();
unshift5(_default4);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11261").Chrono(createConfiguration(true));
const Chrono_export = require("module_11261").Chrono;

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
