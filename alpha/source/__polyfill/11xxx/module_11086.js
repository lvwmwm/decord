// Module ID: 11086
// Function ID: 11087
// Dependencies: [11027, 11034, 11036, 11087, 11088, 11060, 11089, 11090, 11091, 11092, 11094, 11095, 11096, 11097, 11098, 11067]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11086
import _mod11060 from "module_11060" /* 11060 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11067 */;
import _mod11087 from "module_11087" /* 11087 */;
import _mod11088 from "module_11088" /* 11088 */;
import _mod11089 from "module_11089" /* 11089 */;
import _mod11090 from "module_11090" /* 11090 */;
import _mod11091 from "module_11091" /* 11091 */;
import _mod11092 from "module_11092" /* 11092 */;
import _mod11094 from "module_11094" /* 11094 */;
import _mod11095 from "module_11095" /* 11095 */;
import _mod11096 from "module_11096" /* 11096 */;
import _mod11097 from "module_11097" /* 11097 */;
import _mod11098 from "module_11098" /* 11098 */;
import { Chrono } from "module_11027" /* 11027 */;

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
  items = [new module_11060.default(flag2), , , , , , ];
  new module_11060.default(flag2);
  items[1] = new module_11095.default();
  new module_11095.default();
  items[2] = new module_11089.default();
  new module_11089.default();
  items[3] = new module_11094.default();
  new module_11094.default();
  items[4] = new module_11096.default();
  new module_11096.default();
  items[5] = new module_11097.default();
  new module_11097.default();
  items[6] = new module_11092.default();
  new module_11092.default();
  items1 = [new module_11090.default(), ];
  new module_11090.default();
  items1[1] = new module_11091.default();
  new module_11091.default();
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
  const _default = new module_11087.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11088.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11098.default();
  unshift3(_default2);
  return tmp;
}
const module_11087 = fn(_mod11087);
const module_11088 = fn(_mod11088);
const module_11060 = fn(_mod11060);
const module_11089 = fn(_mod11089);
const module_11090 = fn(_mod11090);
const module_11091 = fn(_mod11091);
const module_11092 = fn(_mod11092);
const module_11094 = fn(_mod11094);
const module_11095 = fn(_mod11095);
const module_11096 = fn(_mod11096);
const module_11097 = fn(_mod11097);
const module_11098 = fn(_mod11098);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11087.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11088.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11098.default();
unshift3(_default2);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11027").Chrono(createConfiguration(true));
const Chrono_export = require("module_11027").Chrono;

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
