// Module ID: 11935
// Function ID: 11936
// Dependencies: [11888, 11895, 11897, 11921, 11933, 11936, 11937, 11939, 11940, 11941, 11942, 11943, 11944, 11945, 11946, 11928]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11935
import _mod11921 from "module_11921" /* 11921 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11928 */;
import _mod11933 from "module_11933" /* 11933 */;
import _mod11936 from "module_11936" /* 11936 */;
import _mod11937 from "module_11937" /* 11937 */;
import _mod11939 from "module_11939" /* 11939 */;
import _mod11940 from "module_11940" /* 11940 */;
import _mod11941 from "module_11941" /* 11941 */;
import _mod11942 from "module_11942" /* 11942 */;
import _mod11943 from "module_11943" /* 11943 */;
import _mod11944 from "module_11944" /* 11944 */;
import _mod11945 from "module_11945" /* 11945 */;
import _mod11946 from "module_11946" /* 11946 */;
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
  items = [new module_11933.default(), , , , , , ];
  new module_11933.default();
  items[1] = new module_11921.default(flag2);
  new module_11921.default(flag2);
  items[2] = new module_11936.default();
  new module_11936.default();
  items[3] = new module_11939.default();
  new module_11939.default();
  items[4] = new module_11944.default();
  new module_11944.default();
  items[5] = new module_11937.default();
  new module_11937.default();
  items[6] = new module_11946.default();
  new module_11946.default();
  items1 = [new module_11940.default(), ];
  new module_11940.default();
  items1[1] = new module_11941.default();
  new module_11941.default();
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
  const _default = new module_11943.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11942.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11945.default();
  unshift3(_default2);
  return tmp;
}
const module_11921 = fn(_mod11921);
const module_11933 = fn(_mod11933);
const module_11936 = fn(_mod11936);
const module_11937 = fn(_mod11937);
const module_11939 = fn(_mod11939);
const module_11940 = fn(_mod11940);
const module_11941 = fn(_mod11941);
const module_11942 = fn(_mod11942);
const module_11943 = fn(_mod11943);
const module_11944 = fn(_mod11944);
const module_11945 = fn(_mod11945);
const module_11946 = fn(_mod11946);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11943.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11942.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11945.default();
unshift3(_default2);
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
