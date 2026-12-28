// Module ID: 11863
// Function ID: 11864
// Dependencies: [11864, 11866, 11868, 11869, 11870, 11871, 11872, 11873, 11874, 11875, 11876, 11707, 11714, 11716, 11740, 11877, 11752, 11747]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11863
import _mod11740 from "module_11740" /* 11740 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11747 */;
import _mod11752 from "module_11752" /* 11752 */;
import _mod11864 from "module_11864" /* 11864 */;
import _mod11866 from "module_11866" /* 11866 */;
import _mod11868 from "module_11868" /* 11868 */;
import _mod11869 from "module_11869" /* 11869 */;
import _mod11870 from "module_11870" /* 11870 */;
import _mod11871 from "module_11871" /* 11871 */;
import _mod11872 from "module_11872" /* 11872 */;
import _mod11873 from "module_11873" /* 11873 */;
import _mod11874 from "module_11874" /* 11874 */;
import _mod11875 from "module_11875" /* 11875 */;
import _mod11876 from "module_11876" /* 11876 */;
import _mod11877 from "module_11877" /* 11877 */;
import { Chrono } from "module_11707" /* 11707 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11752.default(), , , , , , ];
  new module_11752.default();
  items[1] = new module_11740.default(true);
  new module_11740.default(true);
  items[2] = new module_11864.default();
  new module_11864.default();
  items[3] = new module_11866.default();
  new module_11866.default();
  items[4] = new module_11875.default();
  new module_11875.default();
  items[5] = new module_11869.default(flag);
  new module_11869.default(flag);
  items[6] = new module_11870.default();
  new module_11870.default();
  items1 = [new module_11872.default(), ];
  new module_11872.default();
  items1[1] = new module_11871.default();
  new module_11871.default();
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
  const _default = new module_11873.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11874.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11868.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11876.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11877.default();
  unshift5(_default4);
  return tmp;
}
const module_11864 = fn(_mod11864);
const module_11866 = fn(_mod11866);
const module_11868 = fn(_mod11868);
const module_11869 = fn(_mod11869);
const module_11870 = fn(_mod11870);
const module_11871 = fn(_mod11871);
const module_11872 = fn(_mod11872);
const module_11873 = fn(_mod11873);
const module_11874 = fn(_mod11874);
const module_11875 = fn(_mod11875);
const module_11876 = fn(_mod11876);
const module_11740 = fn(_mod11740);
const module_11877 = fn(_mod11877);
const module_11752 = fn(_mod11752);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11873.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11874.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11868.default();
unshift3(_default2);
let parsers3 = configuration.parsers;
let unshift4 = parsers3.unshift;
let _default3 = new module_11876.default();
unshift4(_default3);
let parsers4 = configuration.parsers;
let unshift5 = parsers4.unshift;
let _default4 = new module_11877.default();
unshift5(_default4);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11707").Chrono(createConfiguration(true));
const Chrono_export = require("module_11707").Chrono;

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
