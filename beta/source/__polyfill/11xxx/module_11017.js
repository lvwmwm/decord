// Module ID: 11017
// Function ID: 11018
// Dependencies: [10934, 10941, 10943, 10967, 11018, 11020, 11021, 11022, 11023, 11024, 11025, 10974]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11017
import _mod10967 from "module_10967" /* 10967 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 10974 */;
import _mod11018 from "module_11018" /* 11018 */;
import _mod11020 from "module_11020" /* 11020 */;
import _mod11021 from "module_11021" /* 11021 */;
import _mod11022 from "module_11022" /* 11022 */;
import _mod11023 from "module_11023" /* 11023 */;
import _mod11024 from "module_11024" /* 11024 */;
import _mod11025 from "module_11025" /* 11025 */;
import { Chrono } from "module_10934" /* 10934 */;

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
  items = [new module_10967.default(flag2), , , ];
  new module_10967.default(flag2);
  items[1] = new module_11018.default();
  new module_11018.default();
  items[2] = new module_11020.default();
  new module_11020.default();
  items[3] = new module_11023.default();
  new module_11023.default();
  items1 = [new module_11021.default(), ];
  new module_11021.default();
  items1[1] = new module_11022.default();
  new module_11022.default();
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
  const push = parsers.push;
  const _default = new module_11024.default();
  push(_default);
  const parsers1 = tmp.parsers;
  const push2 = parsers1.push;
  const _default1 = new module_11025.default();
  push2(_default1);
  return tmp;
}
const module_10967 = fn(_mod10967);
const module_11018 = fn(_mod11018);
const module_11020 = fn(_mod11020);
const module_11021 = fn(_mod11021);
const module_11022 = fn(_mod11022);
const module_11023 = fn(_mod11023);
const module_11024 = fn(_mod11024);
const module_11025 = fn(_mod11025);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let push = parsers.push;
let _default = new module_11024.default();
push(_default);
let parsers1 = configuration.parsers;
let push2 = parsers1.push;
let _default1 = new module_11025.default();
push2(_default1);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_10934").Chrono(createConfiguration(true));
const Chrono_export = require("module_10934").Chrono;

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
