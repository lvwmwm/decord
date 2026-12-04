// Module ID: 11265
// Function ID: 11266
// Name: casual
// Dependencies: [11266, 11268, 11269, 11270, 11271, 11272, 11273, 11274, 11275, 11276, 11277, 11278, 11279, 11280, 11281, 11127, 11282, 11283, 11094, 11134]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11265 (casual)
import _mod11094 from "module_11094" /* 11094 */;
import _mod11127 from "module_11127" /* 11127 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11134 */;
import _mod11266 from "module_11266" /* 11266 */;
import _mod11268 from "module_11268" /* 11268 */;
import _mod11269 from "module_11269" /* 11269 */;
import _mod11270 from "module_11270" /* 11270 */;
import _mod11271 from "module_11271" /* 11271 */;
import _mod11272 from "module_11272" /* 11272 */;
import _mod11273 from "module_11273" /* 11273 */;
import _mod11274 from "module_11274" /* 11274 */;
import _mod11275 from "module_11275" /* 11275 */;
import _mod11276 from "module_11276" /* 11276 */;
import _mod11277 from "module_11277" /* 11277 */;
import _mod11278 from "module_11278" /* 11278 */;
import _mod11279 from "module_11279" /* 11279 */;
import _mod11280 from "module_11280" /* 11280 */;
import _mod11281 from "module_11281" /* 11281 */;
import _mod11282 from "module_11282" /* 11282 */;
import _mod11283 from "module_11283" /* 11283 */;

function createConfiguration(flag, arg1) {
  let items;
  let items1;
  if (flag === undefined) {
    flag = true;
  }
  let flag2 = arg1;
  if (arg1 === undefined) {
    flag2 = false;
  }
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11127.default(flag2), , , , , , , , , ];
  new module_11127.default(flag2);
  items[1] = new module_11266.default();
  new module_11266.default();
  items[2] = new module_11268.default();
  new module_11268.default();
  items[3] = new module_11269.default();
  new module_11269.default();
  items[4] = new module_11280.default();
  new module_11280.default();
  items[5] = new module_11271.default();
  new module_11271.default();
  items[6] = new module_11272.default();
  new module_11272.default();
  items[7] = new module_11273.default(flag);
  new module_11273.default(flag);
  items[8] = new module_11274.default(flag);
  new module_11274.default(flag);
  items[9] = new module_11275.default(flag);
  new module_11275.default(flag);
  items1 = [new module_11283.default(), , ];
  new module_11283.default();
  items1[1] = new module_11277.default();
  new module_11277.default();
  items1[2] = new module_11276.default();
  new module_11276.default();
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
    flag = false;
  }
  const tmp = createConfiguration(false, flag);
  const parsers = tmp.parsers;
  const unshift = parsers.unshift;
  const _default = new module_11278.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11279.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11270.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11281.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11282.default();
  unshift5(_default4);
  return tmp;
}
const module_11266 = fn(_mod11266);
const module_11268 = fn(_mod11268);
const module_11269 = fn(_mod11269);
const module_11270 = fn(_mod11270);
const module_11271 = fn(_mod11271);
const module_11272 = fn(_mod11272);
const module_11273 = fn(_mod11273);
const module_11274 = fn(_mod11274);
const module_11275 = fn(_mod11275);
const module_11276 = fn(_mod11276);
const module_11277 = fn(_mod11277);
const module_11278 = fn(_mod11278);
const module_11279 = fn(_mod11279);
const module_11280 = fn(_mod11280);
const module_11281 = fn(_mod11281);
const module_11127 = fn(_mod11127);
const module_11282 = fn(_mod11282);
const module_11283 = fn(_mod11283);
const Chrono = _mod11094.Chrono;
const configuration = createConfiguration(false, false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11278.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11279.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11270.default();
unshift3(_default2);
let parsers3 = configuration.parsers;
let unshift4 = parsers3.unshift;
let _default3 = new module_11281.default();
unshift4(_default3);
let parsers4 = configuration.parsers;
let unshift5 = parsers4.unshift;
let _default4 = new module_11282.default();
unshift5(_default4);
const chrono = new Chrono(configuration);
const chrono1 = new _mod11094.Chrono(createConfiguration(true, false));
const chrono2 = new _mod11094.Chrono(createConfiguration(false, true));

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
export const casual = chrono;
export const strict = chrono1;
export const GB = chrono2;
