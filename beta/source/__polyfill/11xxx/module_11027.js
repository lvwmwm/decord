// Module ID: 11027
// Function ID: 11028
// Dependencies: [10935, 10942, 10944, 11028, 11029, 11030, 11031, 10968, 11032, 11034, 11035, 11036, 11037, 11038, 11039, 11040, 11041, 11042, 11043, 11044, 10975]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11027
import _mod10968 from "module_10968" /* 10968 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 10975 */;
import _mod11028 from "module_11028" /* 11028 */;
import _mod11029 from "module_11029" /* 11029 */;
import _mod11030 from "module_11030" /* 11030 */;
import _mod11031 from "module_11031" /* 11031 */;
import _mod11032 from "module_11032" /* 11032 */;
import _mod11034 from "module_11034" /* 11034 */;
import _mod11035 from "module_11035" /* 11035 */;
import _mod11036 from "module_11036" /* 11036 */;
import _mod11037 from "module_11037" /* 11037 */;
import _mod11038 from "module_11038" /* 11038 */;
import _mod11039 from "module_11039" /* 11039 */;
import _mod11040 from "module_11040" /* 11040 */;
import _mod11041 from "module_11041" /* 11041 */;
import _mod11042 from "module_11042" /* 11042 */;
import _mod11043 from "module_11043" /* 11043 */;
import _mod11044 from "module_11044" /* 11044 */;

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
  items = [new module_10968.default(flag2), , , , , , , , , ];
  new module_10968.default(flag2);
  items[1] = new module_11032.default();
  new module_11032.default();
  items[2] = new module_11035.default();
  new module_11035.default();
  items[3] = new module_11036.default();
  new module_11036.default();
  items[4] = new module_11034.default();
  new module_11034.default();
  items[5] = new module_11039.default();
  new module_11039.default();
  items[6] = new module_11037.default();
  new module_11037.default();
  items[7] = new module_11038.default(flag);
  new module_11038.default(flag);
  items[8] = new module_11043.default(flag);
  new module_11043.default(flag);
  items[9] = new module_11044.default(flag);
  new module_11044.default(flag);
  items1 = [new module_11029.default(), ];
  new module_11029.default();
  items1[1] = new module_11028.default();
  new module_11028.default();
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
  const _default = new module_11030.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11031.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11040.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11036.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11042.default();
  unshift5(_default4);
  const parsers5 = tmp.parsers;
  const unshift6 = parsers5.unshift;
  const _default5 = new module_11041.default();
  unshift6(_default5);
  return tmp;
}
const module_11028 = fn(_mod11028);
const module_11029 = fn(_mod11029);
const module_11030 = fn(_mod11030);
const module_11031 = fn(_mod11031);
const module_10968 = fn(_mod10968);
const module_11032 = fn(_mod11032);
const module_11034 = fn(_mod11034);
const module_11035 = fn(_mod11035);
const module_11036 = fn(_mod11036);
const module_11037 = fn(_mod11037);
const module_11038 = fn(_mod11038);
const module_11039 = fn(_mod11039);
const module_11040 = fn(_mod11040);
const module_11041 = fn(_mod11041);
const module_11042 = fn(_mod11042);
const module_11043 = fn(_mod11043);
const module_11044 = fn(_mod11044);
const chrono = new require("module_10935").Chrono(createCasualConfiguration());
const chrono1 = new require("module_10935").Chrono(createConfiguration(true));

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
export const Chrono = require("module_10935").Chrono;
export const ParsingResult = require("ReferenceWithTimezone").ParsingResult;
export const ParsingComponents = require("ReferenceWithTimezone").ParsingComponents;
export const ReferenceWithTimezone = require("ReferenceWithTimezone").ReferenceWithTimezone;
export const Meridiem = require("Meridiem").Meridiem;
export const Weekday = require("Meridiem").Weekday;
export const casual = chrono;
export const strict = chrono1;
