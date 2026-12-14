// Module ID: 11328
// Function ID: 11329
// Dependencies: [11281, 11288, 11290, 11314, 11326, 11329, 11330, 11332, 11333, 11334, 11335, 11336, 11337, 11338, 11339, 11321]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11328
import _mod11314 from "module_11314" /* 11314 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11321 */;
import _mod11326 from "module_11326" /* 11326 */;
import _mod11329 from "module_11329" /* 11329 */;
import _mod11330 from "module_11330" /* 11330 */;
import _mod11332 from "module_11332" /* 11332 */;
import _mod11333 from "module_11333" /* 11333 */;
import _mod11334 from "module_11334" /* 11334 */;
import _mod11335 from "module_11335" /* 11335 */;
import _mod11336 from "module_11336" /* 11336 */;
import _mod11337 from "module_11337" /* 11337 */;
import _mod11338 from "module_11338" /* 11338 */;
import _mod11339 from "module_11339" /* 11339 */;
import { Chrono } from "module_11281" /* 11281 */;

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
  items = [new module_11326.default(), , , , , , ];
  new module_11326.default();
  items[1] = new module_11314.default(flag2);
  new module_11314.default(flag2);
  items[2] = new module_11329.default();
  new module_11329.default();
  items[3] = new module_11332.default();
  new module_11332.default();
  items[4] = new module_11337.default();
  new module_11337.default();
  items[5] = new module_11330.default();
  new module_11330.default();
  items[6] = new module_11339.default();
  new module_11339.default();
  items1 = [new module_11333.default(), ];
  new module_11333.default();
  items1[1] = new module_11334.default();
  new module_11334.default();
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
  const _default = new module_11336.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11335.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11338.default();
  unshift3(_default2);
  return tmp;
}
const module_11314 = fn(_mod11314);
const module_11326 = fn(_mod11326);
const module_11329 = fn(_mod11329);
const module_11330 = fn(_mod11330);
const module_11332 = fn(_mod11332);
const module_11333 = fn(_mod11333);
const module_11334 = fn(_mod11334);
const module_11335 = fn(_mod11335);
const module_11336 = fn(_mod11336);
const module_11337 = fn(_mod11337);
const module_11338 = fn(_mod11338);
const module_11339 = fn(_mod11339);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11336.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11335.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11338.default();
unshift3(_default2);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11281").Chrono(createConfiguration(true));
const Chrono_export = require("module_11281").Chrono;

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
