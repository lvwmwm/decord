// Module ID: 11870
// Function ID: 11871
// Dependencies: [11724, 11731, 11733, 11757, 11871, 11873, 11874, 11875, 11876, 11877, 11878, 11879, 11764]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11870
import _mod11757 from "module_11757" /* 11757 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11764 */;
import _mod11871 from "module_11871" /* 11871 */;
import _mod11873 from "module_11873" /* 11873 */;
import _mod11874 from "module_11874" /* 11874 */;
import _mod11875 from "module_11875" /* 11875 */;
import _mod11876 from "module_11876" /* 11876 */;
import _mod11877 from "module_11877" /* 11877 */;
import _mod11878 from "module_11878" /* 11878 */;
import _mod11879 from "module_11879" /* 11879 */;
import { Chrono } from "module_11724" /* 11724 */;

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
  items = [new module_11757.default(flag2), , , , ];
  new module_11757.default(flag2);
  items[1] = new module_11871.default();
  new module_11871.default();
  items[2] = new module_11873.default();
  new module_11873.default();
  items[3] = new module_11876.default();
  new module_11876.default();
  items[4] = new module_11879.default();
  new module_11879.default();
  items1 = [new module_11874.default(), ];
  new module_11874.default();
  items1[1] = new module_11875.default();
  new module_11875.default();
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
  const _default = new module_11877.default();
  push(_default);
  const parsers1 = tmp.parsers;
  const push2 = parsers1.push;
  const _default1 = new module_11878.default();
  push2(_default1);
  return tmp;
}
const module_11757 = fn(_mod11757);
const module_11871 = fn(_mod11871);
const module_11873 = fn(_mod11873);
const module_11874 = fn(_mod11874);
const module_11875 = fn(_mod11875);
const module_11876 = fn(_mod11876);
const module_11877 = fn(_mod11877);
const module_11878 = fn(_mod11878);
const module_11879 = fn(_mod11879);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let push = parsers.push;
let _default = new module_11877.default();
push(_default);
let parsers1 = configuration.parsers;
let push2 = parsers1.push;
let _default1 = new module_11878.default();
push2(_default1);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11724").Chrono(createConfiguration(true));
const Chrono_export = require("module_11724").Chrono;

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
