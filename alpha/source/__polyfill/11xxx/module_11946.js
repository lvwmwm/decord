// Module ID: 11946
// Function ID: 11947
// Dependencies: [11899, 11906, 11908, 11932, 11944, 11947, 11948, 11950, 11951, 11952, 11953, 11954, 11955, 11956, 11957, 11939]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11946
import _mod11932 from "module_11932" /* 11932 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11939 */;
import _mod11944 from "module_11944" /* 11944 */;
import _mod11947 from "module_11947" /* 11947 */;
import _mod11948 from "module_11948" /* 11948 */;
import _mod11950 from "module_11950" /* 11950 */;
import _mod11951 from "module_11951" /* 11951 */;
import _mod11952 from "module_11952" /* 11952 */;
import _mod11953 from "module_11953" /* 11953 */;
import _mod11954 from "module_11954" /* 11954 */;
import _mod11955 from "module_11955" /* 11955 */;
import _mod11956 from "module_11956" /* 11956 */;
import _mod11957 from "module_11957" /* 11957 */;
import { Chrono } from "module_11899" /* 11899 */;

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
  items = [new module_11944.default(), , , , , , ];
  new module_11944.default();
  items[1] = new module_11932.default(flag2);
  new module_11932.default(flag2);
  items[2] = new module_11947.default();
  new module_11947.default();
  items[3] = new module_11950.default();
  new module_11950.default();
  items[4] = new module_11955.default();
  new module_11955.default();
  items[5] = new module_11948.default();
  new module_11948.default();
  items[6] = new module_11957.default();
  new module_11957.default();
  items1 = [new module_11951.default(), ];
  new module_11951.default();
  items1[1] = new module_11952.default();
  new module_11952.default();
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
  const _default = new module_11954.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11953.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11956.default();
  unshift3(_default2);
  return tmp;
}
const module_11932 = fn(_mod11932);
const module_11944 = fn(_mod11944);
const module_11947 = fn(_mod11947);
const module_11948 = fn(_mod11948);
const module_11950 = fn(_mod11950);
const module_11951 = fn(_mod11951);
const module_11952 = fn(_mod11952);
const module_11953 = fn(_mod11953);
const module_11954 = fn(_mod11954);
const module_11955 = fn(_mod11955);
const module_11956 = fn(_mod11956);
const module_11957 = fn(_mod11957);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11954.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11953.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11956.default();
unshift3(_default2);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11899").Chrono(createConfiguration(true));
const Chrono_export = require("module_11899").Chrono;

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
