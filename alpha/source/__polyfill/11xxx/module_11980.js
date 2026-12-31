// Module ID: 11980
// Function ID: 11981
// Dependencies: [11888, 11895, 11897, 11981, 11982, 11983, 11984, 11921, 11985, 11987, 11988, 11989, 11990, 11991, 11992, 11993, 11994, 11995, 11996, 11997, 11928]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11980
import _mod11921 from "module_11921" /* 11921 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11928 */;
import _mod11981 from "module_11981" /* 11981 */;
import _mod11982 from "module_11982" /* 11982 */;
import _mod11983 from "module_11983" /* 11983 */;
import _mod11984 from "module_11984" /* 11984 */;
import _mod11985 from "module_11985" /* 11985 */;
import _mod11987 from "module_11987" /* 11987 */;
import _mod11988 from "module_11988" /* 11988 */;
import _mod11989 from "module_11989" /* 11989 */;
import _mod11990 from "module_11990" /* 11990 */;
import _mod11991 from "module_11991" /* 11991 */;
import _mod11992 from "module_11992" /* 11992 */;
import _mod11993 from "module_11993" /* 11993 */;
import _mod11994 from "module_11994" /* 11994 */;
import _mod11995 from "module_11995" /* 11995 */;
import _mod11996 from "module_11996" /* 11996 */;
import _mod11997 from "module_11997" /* 11997 */;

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
  items = [new module_11921.default(flag2), , , , , , , , , ];
  new module_11921.default(flag2);
  items[1] = new module_11985.default();
  new module_11985.default();
  items[2] = new module_11988.default();
  new module_11988.default();
  items[3] = new module_11989.default();
  new module_11989.default();
  items[4] = new module_11987.default();
  new module_11987.default();
  items[5] = new module_11992.default();
  new module_11992.default();
  items[6] = new module_11990.default();
  new module_11990.default();
  items[7] = new module_11991.default(flag);
  new module_11991.default(flag);
  items[8] = new module_11996.default(flag);
  new module_11996.default(flag);
  items[9] = new module_11997.default(flag);
  new module_11997.default(flag);
  items1 = [new module_11982.default(), ];
  new module_11982.default();
  items1[1] = new module_11981.default();
  new module_11981.default();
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
  const _default = new module_11983.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11984.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11993.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11989.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11995.default();
  unshift5(_default4);
  const parsers5 = tmp.parsers;
  const unshift6 = parsers5.unshift;
  const _default5 = new module_11994.default();
  unshift6(_default5);
  return tmp;
}
const module_11981 = fn(_mod11981);
const module_11982 = fn(_mod11982);
const module_11983 = fn(_mod11983);
const module_11984 = fn(_mod11984);
const module_11921 = fn(_mod11921);
const module_11985 = fn(_mod11985);
const module_11987 = fn(_mod11987);
const module_11988 = fn(_mod11988);
const module_11989 = fn(_mod11989);
const module_11990 = fn(_mod11990);
const module_11991 = fn(_mod11991);
const module_11992 = fn(_mod11992);
const module_11993 = fn(_mod11993);
const module_11994 = fn(_mod11994);
const module_11995 = fn(_mod11995);
const module_11996 = fn(_mod11996);
const module_11997 = fn(_mod11997);
const chrono = new require("module_11888").Chrono(createCasualConfiguration());
const chrono1 = new require("module_11888").Chrono(createConfiguration(true));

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
export const Chrono = require("module_11888").Chrono;
export const ParsingResult = require("ReferenceWithTimezone").ParsingResult;
export const ParsingComponents = require("ReferenceWithTimezone").ParsingComponents;
export const ReferenceWithTimezone = require("ReferenceWithTimezone").ReferenceWithTimezone;
export const Meridiem = require("Meridiem").Meridiem;
export const Weekday = require("Meridiem").Weekday;
export const casual = chrono;
export const strict = chrono1;
