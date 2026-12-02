// Module ID: 11080
// Function ID: 11081
// Dependencies: [10934, 10941, 10943, 10967, 11081, 11083, 11084, 11085, 11086, 11087, 11088, 11089, 10974]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11080
import _mod10967 from "module_10967" /* 10967 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 10974 */;
import _mod11081 from "module_11081" /* 11081 */;
import _mod11083 from "module_11083" /* 11083 */;
import _mod11084 from "module_11084" /* 11084 */;
import _mod11085 from "module_11085" /* 11085 */;
import _mod11086 from "module_11086" /* 11086 */;
import _mod11087 from "module_11087" /* 11087 */;
import _mod11088 from "module_11088" /* 11088 */;
import _mod11089 from "module_11089" /* 11089 */;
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
  items = [new module_10967.default(flag2), , , , ];
  new module_10967.default(flag2);
  items[1] = new module_11081.default();
  new module_11081.default();
  items[2] = new module_11083.default();
  new module_11083.default();
  items[3] = new module_11086.default();
  new module_11086.default();
  items[4] = new module_11089.default();
  new module_11089.default();
  items1 = [new module_11084.default(), ];
  new module_11084.default();
  items1[1] = new module_11085.default();
  new module_11085.default();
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
  const _default = new module_11087.default();
  push(_default);
  const parsers1 = tmp.parsers;
  const push2 = parsers1.push;
  const _default1 = new module_11088.default();
  push2(_default1);
  return tmp;
}
const module_10967 = fn(_mod10967);
const module_11081 = fn(_mod11081);
const module_11083 = fn(_mod11083);
const module_11084 = fn(_mod11084);
const module_11085 = fn(_mod11085);
const module_11086 = fn(_mod11086);
const module_11087 = fn(_mod11087);
const module_11088 = fn(_mod11088);
const module_11089 = fn(_mod11089);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let push = parsers.push;
let _default = new module_11087.default();
push(_default);
let parsers1 = configuration.parsers;
let push2 = parsers1.push;
let _default1 = new module_11088.default();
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
