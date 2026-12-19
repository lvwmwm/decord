// Module ID: 11700
// Function ID: 11701
// Dependencies: [11701, 11703, 11705, 11706, 11707, 11708, 11709, 11710, 11711, 11712, 11713, 11544, 11551, 11553, 11577, 11714, 11589, 11584]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11700
import _mod11577 from "module_11577" /* 11577 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11584 */;
import _mod11589 from "module_11589" /* 11589 */;
import _mod11701 from "module_11701" /* 11701 */;
import _mod11703 from "module_11703" /* 11703 */;
import _mod11705 from "module_11705" /* 11705 */;
import _mod11706 from "module_11706" /* 11706 */;
import _mod11707 from "module_11707" /* 11707 */;
import _mod11708 from "module_11708" /* 11708 */;
import _mod11709 from "module_11709" /* 11709 */;
import _mod11710 from "module_11710" /* 11710 */;
import _mod11711 from "module_11711" /* 11711 */;
import _mod11712 from "module_11712" /* 11712 */;
import _mod11713 from "module_11713" /* 11713 */;
import _mod11714 from "module_11714" /* 11714 */;
import { Chrono } from "module_11544" /* 11544 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11589.default(), , , , , , ];
  new module_11589.default();
  items[1] = new module_11577.default(true);
  new module_11577.default(true);
  items[2] = new module_11701.default();
  new module_11701.default();
  items[3] = new module_11703.default();
  new module_11703.default();
  items[4] = new module_11712.default();
  new module_11712.default();
  items[5] = new module_11706.default(flag);
  new module_11706.default(flag);
  items[6] = new module_11707.default();
  new module_11707.default();
  items1 = [new module_11709.default(), ];
  new module_11709.default();
  items1[1] = new module_11708.default();
  new module_11708.default();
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
  const _default = new module_11710.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11711.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11705.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11713.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11714.default();
  unshift5(_default4);
  return tmp;
}
const module_11701 = fn(_mod11701);
const module_11703 = fn(_mod11703);
const module_11705 = fn(_mod11705);
const module_11706 = fn(_mod11706);
const module_11707 = fn(_mod11707);
const module_11708 = fn(_mod11708);
const module_11709 = fn(_mod11709);
const module_11710 = fn(_mod11710);
const module_11711 = fn(_mod11711);
const module_11712 = fn(_mod11712);
const module_11713 = fn(_mod11713);
const module_11577 = fn(_mod11577);
const module_11714 = fn(_mod11714);
const module_11589 = fn(_mod11589);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11710.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11711.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11705.default();
unshift3(_default2);
let parsers3 = configuration.parsers;
let unshift4 = parsers3.unshift;
let _default3 = new module_11713.default();
unshift4(_default3);
let parsers4 = configuration.parsers;
let unshift5 = parsers4.unshift;
let _default4 = new module_11714.default();
unshift5(_default4);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11544").Chrono(createConfiguration(true));
const Chrono_export = require("module_11544").Chrono;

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
