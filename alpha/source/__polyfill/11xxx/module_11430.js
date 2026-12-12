// Module ID: 11430
// Function ID: 11431
// Dependencies: [11431, 11433, 11435, 11436, 11437, 11438, 11439, 11440, 11441, 11442, 11443, 11274, 11281, 11283, 11307, 11444, 11319, 11314]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11430
import _mod11307 from "module_11307" /* 11307 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11314 */;
import _mod11319 from "module_11319" /* 11319 */;
import _mod11431 from "module_11431" /* 11431 */;
import _mod11433 from "module_11433" /* 11433 */;
import _mod11435 from "module_11435" /* 11435 */;
import _mod11436 from "module_11436" /* 11436 */;
import _mod11437 from "module_11437" /* 11437 */;
import _mod11438 from "module_11438" /* 11438 */;
import _mod11439 from "module_11439" /* 11439 */;
import _mod11440 from "module_11440" /* 11440 */;
import _mod11441 from "module_11441" /* 11441 */;
import _mod11442 from "module_11442" /* 11442 */;
import _mod11443 from "module_11443" /* 11443 */;
import _mod11444 from "module_11444" /* 11444 */;
import { Chrono } from "module_11274" /* 11274 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11319.default(), , , , , , ];
  new module_11319.default();
  items[1] = new module_11307.default(true);
  new module_11307.default(true);
  items[2] = new module_11431.default();
  new module_11431.default();
  items[3] = new module_11433.default();
  new module_11433.default();
  items[4] = new module_11442.default();
  new module_11442.default();
  items[5] = new module_11436.default(flag);
  new module_11436.default(flag);
  items[6] = new module_11437.default();
  new module_11437.default();
  items1 = [new module_11439.default(), ];
  new module_11439.default();
  items1[1] = new module_11438.default();
  new module_11438.default();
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
  const _default = new module_11440.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11441.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11435.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11443.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11444.default();
  unshift5(_default4);
  return tmp;
}
const module_11431 = fn(_mod11431);
const module_11433 = fn(_mod11433);
const module_11435 = fn(_mod11435);
const module_11436 = fn(_mod11436);
const module_11437 = fn(_mod11437);
const module_11438 = fn(_mod11438);
const module_11439 = fn(_mod11439);
const module_11440 = fn(_mod11440);
const module_11441 = fn(_mod11441);
const module_11442 = fn(_mod11442);
const module_11443 = fn(_mod11443);
const module_11307 = fn(_mod11307);
const module_11444 = fn(_mod11444);
const module_11319 = fn(_mod11319);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11440.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11441.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11435.default();
unshift3(_default2);
let parsers3 = configuration.parsers;
let unshift4 = parsers3.unshift;
let _default3 = new module_11443.default();
unshift4(_default3);
let parsers4 = configuration.parsers;
let unshift5 = parsers4.unshift;
let _default4 = new module_11444.default();
unshift5(_default4);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11274").Chrono(createConfiguration(true));
const Chrono_export = require("module_11274").Chrono;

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
