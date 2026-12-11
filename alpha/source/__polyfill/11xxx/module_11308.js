// Module ID: 11308
// Function ID: 11309
// Dependencies: [11261, 11268, 11270, 11294, 11306, 11309, 11310, 11312, 11313, 11314, 11315, 11316, 11317, 11318, 11319, 11301]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11308
import _mod11294 from "module_11294" /* 11294 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11301 */;
import _mod11306 from "module_11306" /* 11306 */;
import _mod11309 from "module_11309" /* 11309 */;
import _mod11310 from "module_11310" /* 11310 */;
import _mod11312 from "module_11312" /* 11312 */;
import _mod11313 from "module_11313" /* 11313 */;
import _mod11314 from "module_11314" /* 11314 */;
import _mod11315 from "module_11315" /* 11315 */;
import _mod11316 from "module_11316" /* 11316 */;
import _mod11317 from "module_11317" /* 11317 */;
import _mod11318 from "module_11318" /* 11318 */;
import _mod11319 from "module_11319" /* 11319 */;
import { Chrono } from "module_11261" /* 11261 */;

const require = globalThis.__r;

function createConfiguration(flag, arg1) {
  let items;
  let items1;
  if (flag === undefined) {
    flag = true;
  }
  let flag2 = arg1;
  if (arg1 === undefined) {
    flag2 = true;
  }
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11306.default(), , , , , , ];
  new module_11306.default();
  items[1] = new module_11294.default(flag2);
  new module_11294.default(flag2);
  items[2] = new module_11309.default();
  new module_11309.default();
  items[3] = new module_11312.default();
  new module_11312.default();
  items[4] = new module_11317.default();
  new module_11317.default();
  items[5] = new module_11310.default();
  new module_11310.default();
  items[6] = new module_11319.default();
  new module_11319.default();
  items1 = [new module_11313.default(), ];
  new module_11313.default();
  items1[1] = new module_11314.default();
  new module_11314.default();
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
  let flag = arg0;
  if (arg0 === undefined) {
    flag = true;
  }
  const tmp = createConfiguration(false, flag);
  const parsers = tmp.parsers;
  const unshift = parsers.unshift;
  const _default = new module_11316.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11315.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11318.default();
  unshift3(_default2);
  return tmp;
}
const module_11294 = fn(_mod11294);
const module_11306 = fn(_mod11306);
const module_11309 = fn(_mod11309);
const module_11310 = fn(_mod11310);
const module_11312 = fn(_mod11312);
const module_11313 = fn(_mod11313);
const module_11314 = fn(_mod11314);
const module_11315 = fn(_mod11315);
const module_11316 = fn(_mod11316);
const module_11317 = fn(_mod11317);
const module_11318 = fn(_mod11318);
const module_11319 = fn(_mod11319);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11316.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11315.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11318.default();
unshift3(_default2);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11261").Chrono(createConfiguration(true));
const Chrono_export = require("module_11261").Chrono;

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
