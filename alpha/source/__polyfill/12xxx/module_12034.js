// Module ID: 12034
// Function ID: 12035
// Dependencies: [11888, 11895, 11897, 11921, 12035, 12037, 12038, 12039, 12040, 12041, 12042, 12043, 11928]
// Exports: createCasualConfiguration, parse, parseDate

// Module 12034
import _mod11921 from "module_11921" /* 11921 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11928 */;
import _mod12035 from "module_12035" /* 12035 */;
import _mod12037 from "module_12037" /* 12037 */;
import _mod12038 from "module_12038" /* 12038 */;
import _mod12039 from "module_12039" /* 12039 */;
import _mod12040 from "module_12040" /* 12040 */;
import _mod12041 from "module_12041" /* 12041 */;
import _mod12042 from "module_12042" /* 12042 */;
import _mod12043 from "module_12043" /* 12043 */;
import { Chrono } from "module_11888" /* 11888 */;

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
  items = [new module_11921.default(flag2), , , , ];
  new module_11921.default(flag2);
  items[1] = new module_12035.default();
  new module_12035.default();
  items[2] = new module_12037.default();
  new module_12037.default();
  items[3] = new module_12040.default();
  new module_12040.default();
  items[4] = new module_12043.default();
  new module_12043.default();
  items1 = [new module_12038.default(), ];
  new module_12038.default();
  items1[1] = new module_12039.default();
  new module_12039.default();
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
  const _default = new module_12041.default();
  push(_default);
  const parsers1 = tmp.parsers;
  const push2 = parsers1.push;
  const _default1 = new module_12042.default();
  push2(_default1);
  return tmp;
}
const module_11921 = fn(_mod11921);
const module_12035 = fn(_mod12035);
const module_12037 = fn(_mod12037);
const module_12038 = fn(_mod12038);
const module_12039 = fn(_mod12039);
const module_12040 = fn(_mod12040);
const module_12041 = fn(_mod12041);
const module_12042 = fn(_mod12042);
const module_12043 = fn(_mod12043);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let push = parsers.push;
let _default = new module_12041.default();
push(_default);
let parsers1 = configuration.parsers;
let push2 = parsers1.push;
let _default1 = new module_12042.default();
push2(_default1);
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
