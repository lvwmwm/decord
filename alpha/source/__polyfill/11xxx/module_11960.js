// Module ID: 11960
// Function ID: 11961
// Dependencies: [11961, 11963, 11964, 11965, 11966, 11967, 11968, 11888, 11895, 11897, 11969, 11970, 11934, 11928]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11960
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11928 */;
import _mod11934 from "module_11934" /* 11934 */;
import _mod11961 from "module_11961" /* 11961 */;
import _mod11963 from "module_11963" /* 11963 */;
import _mod11964 from "module_11964" /* 11964 */;
import _mod11965 from "module_11965" /* 11965 */;
import _mod11966 from "module_11966" /* 11966 */;
import _mod11967 from "module_11967" /* 11967 */;
import _mod11968 from "module_11968" /* 11968 */;
import _mod11969 from "module_11969" /* 11969 */;
import _mod11970 from "module_11970" /* 11970 */;
import { Chrono } from "module_11888" /* 11888 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  if (flag === undefined) {
    flag = true;
  }
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11961.default(), , , , ];
  new module_11961.default();
  items[1] = new module_11965.default();
  new module_11965.default();
  items[2] = new module_11970.default();
  new module_11970.default();
  items[3] = new module_11966.default();
  new module_11966.default();
  items[4] = new module_11967.default();
  new module_11967.default();
  items1 = [new module_11969.default(), , ];
  new module_11969.default();
  items1[1] = new module_11968.default();
  new module_11968.default();
  items1[2] = new module_11963.default();
  new module_11963.default();
  const result = includeCommonConfiguration(obj, flag);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11934.default));
  return result;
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
  const _default = new module_11964.default();
  unshift(_default);
  return tmp;
}
const module_11961 = fn(_mod11961);
const module_11963 = fn(_mod11963);
const module_11964 = fn(_mod11964);
const module_11965 = fn(_mod11965);
const module_11966 = fn(_mod11966);
const module_11967 = fn(_mod11967);
const module_11968 = fn(_mod11968);
const module_11969 = fn(_mod11969);
const module_11970 = fn(_mod11970);
const module_11934 = fn(_mod11934);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11964.default();
unshift(_default);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11888").Chrono(createConfiguration(true));
const Chrono_export = require("module_11888").Chrono;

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
