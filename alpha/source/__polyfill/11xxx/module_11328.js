// Module ID: 11328
// Function ID: 11329
// Dependencies: [11182, 11189, 11191, 11215, 11329, 11331, 11332, 11333, 11334, 11335, 11336, 11337, 11222]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11328
import _mod11215 from "module_11215" /* 11215 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11222 */;
import _mod11329 from "module_11329" /* 11329 */;
import _mod11331 from "module_11331" /* 11331 */;
import _mod11332 from "module_11332" /* 11332 */;
import _mod11333 from "module_11333" /* 11333 */;
import _mod11334 from "module_11334" /* 11334 */;
import _mod11335 from "module_11335" /* 11335 */;
import _mod11336 from "module_11336" /* 11336 */;
import _mod11337 from "module_11337" /* 11337 */;
import { Chrono } from "module_11182" /* 11182 */;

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
  items = [new module_11215.default(flag2), , , , ];
  new module_11215.default(flag2);
  items[1] = new module_11329.default();
  new module_11329.default();
  items[2] = new module_11331.default();
  new module_11331.default();
  items[3] = new module_11334.default();
  new module_11334.default();
  items[4] = new module_11337.default();
  new module_11337.default();
  items1 = [new module_11332.default(), ];
  new module_11332.default();
  items1[1] = new module_11333.default();
  new module_11333.default();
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
  const _default = new module_11335.default();
  push(_default);
  const parsers1 = tmp.parsers;
  const push2 = parsers1.push;
  const _default1 = new module_11336.default();
  push2(_default1);
  return tmp;
}
const module_11215 = fn(_mod11215);
const module_11329 = fn(_mod11329);
const module_11331 = fn(_mod11331);
const module_11332 = fn(_mod11332);
const module_11333 = fn(_mod11333);
const module_11334 = fn(_mod11334);
const module_11335 = fn(_mod11335);
const module_11336 = fn(_mod11336);
const module_11337 = fn(_mod11337);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let push = parsers.push;
let _default = new module_11335.default();
push(_default);
let parsers1 = configuration.parsers;
let push2 = parsers1.push;
let _default1 = new module_11336.default();
push2(_default1);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11182").Chrono(createConfiguration(true));
const Chrono_export = require("module_11182").Chrono;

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
