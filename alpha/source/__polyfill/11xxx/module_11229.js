// Module ID: 11229
// Function ID: 11230
// Dependencies: [11182, 11189, 11191, 11215, 11227, 11230, 11231, 11233, 11234, 11235, 11236, 11237, 11238, 11239, 11240, 11222]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11229
import _mod11215 from "module_11215" /* 11215 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11222 */;
import _mod11227 from "module_11227" /* 11227 */;
import _mod11230 from "module_11230" /* 11230 */;
import _mod11231 from "module_11231" /* 11231 */;
import _mod11233 from "module_11233" /* 11233 */;
import _mod11234 from "module_11234" /* 11234 */;
import _mod11235 from "module_11235" /* 11235 */;
import _mod11236 from "module_11236" /* 11236 */;
import _mod11237 from "module_11237" /* 11237 */;
import _mod11238 from "module_11238" /* 11238 */;
import _mod11239 from "module_11239" /* 11239 */;
import _mod11240 from "module_11240" /* 11240 */;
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
  items = [new module_11227.default(), , , , , , ];
  new module_11227.default();
  items[1] = new module_11215.default(flag2);
  new module_11215.default(flag2);
  items[2] = new module_11230.default();
  new module_11230.default();
  items[3] = new module_11233.default();
  new module_11233.default();
  items[4] = new module_11238.default();
  new module_11238.default();
  items[5] = new module_11231.default();
  new module_11231.default();
  items[6] = new module_11240.default();
  new module_11240.default();
  items1 = [new module_11234.default(), ];
  new module_11234.default();
  items1[1] = new module_11235.default();
  new module_11235.default();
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
  const _default = new module_11237.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11236.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11239.default();
  unshift3(_default2);
  return tmp;
}
const module_11215 = fn(_mod11215);
const module_11227 = fn(_mod11227);
const module_11230 = fn(_mod11230);
const module_11231 = fn(_mod11231);
const module_11233 = fn(_mod11233);
const module_11234 = fn(_mod11234);
const module_11235 = fn(_mod11235);
const module_11236 = fn(_mod11236);
const module_11237 = fn(_mod11237);
const module_11238 = fn(_mod11238);
const module_11239 = fn(_mod11239);
const module_11240 = fn(_mod11240);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11237.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11236.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11239.default();
unshift3(_default2);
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
