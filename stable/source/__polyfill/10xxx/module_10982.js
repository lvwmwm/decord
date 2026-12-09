// Module ID: 10982
// Function ID: 10983
// Dependencies: [10935, 10942, 10944, 10968, 10980, 10983, 10984, 10986, 10987, 10988, 10989, 10990, 10991, 10992, 10993, 10975]
// Exports: createCasualConfiguration, parse, parseDate

// Module 10982
import _mod10968 from "module_10968" /* 10968 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 10975 */;
import _mod10980 from "module_10980" /* 10980 */;
import _mod10983 from "module_10983" /* 10983 */;
import _mod10984 from "module_10984" /* 10984 */;
import _mod10986 from "module_10986" /* 10986 */;
import _mod10987 from "module_10987" /* 10987 */;
import _mod10988 from "module_10988" /* 10988 */;
import _mod10989 from "module_10989" /* 10989 */;
import _mod10990 from "module_10990" /* 10990 */;
import _mod10991 from "module_10991" /* 10991 */;
import _mod10992 from "module_10992" /* 10992 */;
import _mod10993 from "module_10993" /* 10993 */;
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
  items = [new module_10980.default(), , , , , , ];
  new module_10980.default();
  items[1] = new module_10968.default(flag2);
  new module_10968.default(flag2);
  items[2] = new module_10983.default();
  new module_10983.default();
  items[3] = new module_10986.default();
  new module_10986.default();
  items[4] = new module_10991.default();
  new module_10991.default();
  items[5] = new module_10984.default();
  new module_10984.default();
  items[6] = new module_10993.default();
  new module_10993.default();
  items1 = [new module_10987.default(), ];
  new module_10987.default();
  items1[1] = new module_10988.default();
  new module_10988.default();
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
  const _default = new module_10990.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_10989.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_10992.default();
  unshift3(_default2);
  return tmp;
}
const module_10968 = fn(_mod10968);
const module_10980 = fn(_mod10980);
const module_10983 = fn(_mod10983);
const module_10984 = fn(_mod10984);
const module_10986 = fn(_mod10986);
const module_10987 = fn(_mod10987);
const module_10988 = fn(_mod10988);
const module_10989 = fn(_mod10989);
const module_10990 = fn(_mod10990);
const module_10991 = fn(_mod10991);
const module_10992 = fn(_mod10992);
const module_10993 = fn(_mod10993);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_10990.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_10989.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_10992.default();
unshift3(_default2);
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
