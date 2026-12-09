// Module ID: 11091
// Function ID: 11092
// Dependencies: [11092, 11094, 11096, 11097, 11098, 11099, 11100, 11101, 11102, 11103, 11104, 10935, 10942, 10944, 10968, 11105, 10980, 10975]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11091
import _mod10968 from "module_10968" /* 10968 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 10975 */;
import _mod10980 from "module_10980" /* 10980 */;
import _mod11092 from "module_11092" /* 11092 */;
import _mod11094 from "module_11094" /* 11094 */;
import _mod11096 from "module_11096" /* 11096 */;
import _mod11097 from "module_11097" /* 11097 */;
import _mod11098 from "module_11098" /* 11098 */;
import _mod11099 from "module_11099" /* 11099 */;
import _mod11100 from "module_11100" /* 11100 */;
import _mod11101 from "module_11101" /* 11101 */;
import _mod11102 from "module_11102" /* 11102 */;
import _mod11103 from "module_11103" /* 11103 */;
import _mod11104 from "module_11104" /* 11104 */;
import _mod11105 from "module_11105" /* 11105 */;
import { Chrono } from "module_10935" /* 10935 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_10980.default(), , , , , , ];
  new module_10980.default();
  items[1] = new module_10968.default(true);
  new module_10968.default(true);
  items[2] = new module_11092.default();
  new module_11092.default();
  items[3] = new module_11094.default();
  new module_11094.default();
  items[4] = new module_11103.default();
  new module_11103.default();
  items[5] = new module_11097.default(flag);
  new module_11097.default(flag);
  items[6] = new module_11098.default();
  new module_11098.default();
  items1 = [new module_11100.default(), ];
  new module_11100.default();
  items1[1] = new module_11099.default();
  new module_11099.default();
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
  const _default = new module_11101.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11102.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11096.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11104.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11105.default();
  unshift5(_default4);
  return tmp;
}
const module_11092 = fn(_mod11092);
const module_11094 = fn(_mod11094);
const module_11096 = fn(_mod11096);
const module_11097 = fn(_mod11097);
const module_11098 = fn(_mod11098);
const module_11099 = fn(_mod11099);
const module_11100 = fn(_mod11100);
const module_11101 = fn(_mod11101);
const module_11102 = fn(_mod11102);
const module_11103 = fn(_mod11103);
const module_11104 = fn(_mod11104);
const module_10968 = fn(_mod10968);
const module_11105 = fn(_mod11105);
const module_10980 = fn(_mod10980);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11101.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11102.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11096.default();
unshift3(_default2);
let parsers3 = configuration.parsers;
let unshift4 = parsers3.unshift;
let _default3 = new module_11104.default();
unshift4(_default3);
let parsers4 = configuration.parsers;
let unshift5 = parsers4.unshift;
let _default4 = new module_11105.default();
unshift5(_default4);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_10935").Chrono(createConfiguration(true));
const Chrono_export = require("module_10935").Chrono;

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
