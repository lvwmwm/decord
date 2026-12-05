// Module ID: 11237
// Function ID: 11238
// Dependencies: [11145, 11152, 11154, 11238, 11239, 11240, 11241, 11178, 11242, 11244, 11245, 11246, 11247, 11248, 11249, 11250, 11251, 11252, 11253, 11254, 11185]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11237
import _mod11178 from "module_11178" /* 11178 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11185 */;
import _mod11238 from "module_11238" /* 11238 */;
import _mod11239 from "module_11239" /* 11239 */;
import _mod11240 from "module_11240" /* 11240 */;
import _mod11241 from "module_11241" /* 11241 */;
import _mod11242 from "module_11242" /* 11242 */;
import _mod11244 from "module_11244" /* 11244 */;
import _mod11245 from "module_11245" /* 11245 */;
import _mod11246 from "module_11246" /* 11246 */;
import _mod11247 from "module_11247" /* 11247 */;
import _mod11248 from "module_11248" /* 11248 */;
import _mod11249 from "module_11249" /* 11249 */;
import _mod11250 from "module_11250" /* 11250 */;
import _mod11251 from "module_11251" /* 11251 */;
import _mod11252 from "module_11252" /* 11252 */;
import _mod11253 from "module_11253" /* 11253 */;
import _mod11254 from "module_11254" /* 11254 */;

const require = globalThis.__r;

function createConfiguration(flag) {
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
  items = [new module_11178.default(flag2), , , , , , , , , ];
  new module_11178.default(flag2);
  items[1] = new module_11242.default();
  new module_11242.default();
  items[2] = new module_11245.default();
  new module_11245.default();
  items[3] = new module_11246.default();
  new module_11246.default();
  items[4] = new module_11244.default();
  new module_11244.default();
  items[5] = new module_11249.default();
  new module_11249.default();
  items[6] = new module_11247.default();
  new module_11247.default();
  items[7] = new module_11248.default(flag);
  new module_11248.default(flag);
  items[8] = new module_11253.default(flag);
  new module_11253.default(flag);
  items[9] = new module_11254.default(flag);
  new module_11254.default(flag);
  items1 = [new module_11239.default(), ];
  new module_11239.default();
  items1[1] = new module_11238.default();
  new module_11238.default();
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
  const _default = new module_11240.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11241.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11250.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11246.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11252.default();
  unshift5(_default4);
  const parsers5 = tmp.parsers;
  const unshift6 = parsers5.unshift;
  const _default5 = new module_11251.default();
  unshift6(_default5);
  return tmp;
}
const module_11238 = fn(_mod11238);
const module_11239 = fn(_mod11239);
const module_11240 = fn(_mod11240);
const module_11241 = fn(_mod11241);
const module_11178 = fn(_mod11178);
const module_11242 = fn(_mod11242);
const module_11244 = fn(_mod11244);
const module_11245 = fn(_mod11245);
const module_11246 = fn(_mod11246);
const module_11247 = fn(_mod11247);
const module_11248 = fn(_mod11248);
const module_11249 = fn(_mod11249);
const module_11250 = fn(_mod11250);
const module_11251 = fn(_mod11251);
const module_11252 = fn(_mod11252);
const module_11253 = fn(_mod11253);
const module_11254 = fn(_mod11254);
const chrono = new require("module_11145").Chrono(createCasualConfiguration());
const chrono1 = new require("module_11145").Chrono(createConfiguration(true));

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
export const Chrono = require("module_11145").Chrono;
export const ParsingResult = require("ReferenceWithTimezone").ParsingResult;
export const ParsingComponents = require("ReferenceWithTimezone").ParsingComponents;
export const ReferenceWithTimezone = require("ReferenceWithTimezone").ReferenceWithTimezone;
export const Meridiem = require("Meridiem").Meridiem;
export const Weekday = require("Meridiem").Weekday;
export const casual = chrono;
export const strict = chrono1;
