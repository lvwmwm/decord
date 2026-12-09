// Module ID: 11018
// Function ID: 11019
// Dependencies: [10935, 10942, 10944, 10968, 11019, 11021, 11022, 11023, 11024, 11025, 11026, 10975]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11018
import _mod10968 from "module_10968" /* 10968 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 10975 */;
import _mod11019 from "module_11019" /* 11019 */;
import _mod11021 from "module_11021" /* 11021 */;
import _mod11022 from "module_11022" /* 11022 */;
import _mod11023 from "module_11023" /* 11023 */;
import _mod11024 from "module_11024" /* 11024 */;
import _mod11025 from "module_11025" /* 11025 */;
import _mod11026 from "module_11026" /* 11026 */;
import { Chrono } from "module_10935" /* 10935 */;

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
  items = [new module_10968.default(flag2), , , ];
  new module_10968.default(flag2);
  items[1] = new module_11019.default();
  new module_11019.default();
  items[2] = new module_11021.default();
  new module_11021.default();
  items[3] = new module_11024.default();
  new module_11024.default();
  items1 = [new module_11022.default(), ];
  new module_11022.default();
  items1[1] = new module_11023.default();
  new module_11023.default();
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
  const _default = new module_11025.default();
  push(_default);
  const parsers1 = tmp.parsers;
  const push2 = parsers1.push;
  const _default1 = new module_11026.default();
  push2(_default1);
  return tmp;
}
const module_10968 = fn(_mod10968);
const module_11019 = fn(_mod11019);
const module_11021 = fn(_mod11021);
const module_11022 = fn(_mod11022);
const module_11023 = fn(_mod11023);
const module_11024 = fn(_mod11024);
const module_11025 = fn(_mod11025);
const module_11026 = fn(_mod11026);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let push = parsers.push;
let _default = new module_11025.default();
push(_default);
let parsers1 = configuration.parsers;
let push2 = parsers1.push;
let _default1 = new module_11026.default();
push2(_default1);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_10935").Chrono(createConfiguration(true));
const Chrono_export = require("module_10935").Chrono;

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
