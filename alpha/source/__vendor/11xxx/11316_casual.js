// Module ID: 11316
// Function ID: 11317
// Name: casual
// Dependencies: [11317, 11319, 11320, 11321, 11322, 11323, 11324, 11325, 11326, 11327, 11328, 11329, 11330, 11331, 11332, 11178, 11333, 11334, 11145, 11185]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11316 (casual)
import _mod11145 from "module_11145" /* 11145 */;
import _mod11178 from "module_11178" /* 11178 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11185 */;
import _mod11317 from "module_11317" /* 11317 */;
import _mod11319 from "module_11319" /* 11319 */;
import _mod11320 from "module_11320" /* 11320 */;
import _mod11321 from "module_11321" /* 11321 */;
import _mod11322 from "module_11322" /* 11322 */;
import _mod11323 from "module_11323" /* 11323 */;
import _mod11324 from "module_11324" /* 11324 */;
import _mod11325 from "module_11325" /* 11325 */;
import _mod11326 from "module_11326" /* 11326 */;
import _mod11327 from "module_11327" /* 11327 */;
import _mod11328 from "module_11328" /* 11328 */;
import _mod11329 from "module_11329" /* 11329 */;
import _mod11330 from "module_11330" /* 11330 */;
import _mod11331 from "module_11331" /* 11331 */;
import _mod11332 from "module_11332" /* 11332 */;
import _mod11333 from "module_11333" /* 11333 */;
import _mod11334 from "module_11334" /* 11334 */;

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
  items = [new module_11178.default(flag2), , , , , , , , , ];
  new module_11178.default(flag2);
  items[1] = new module_11317.default();
  new module_11317.default();
  items[2] = new module_11319.default();
  new module_11319.default();
  items[3] = new module_11320.default();
  new module_11320.default();
  items[4] = new module_11331.default();
  new module_11331.default();
  items[5] = new module_11322.default();
  new module_11322.default();
  items[6] = new module_11323.default();
  new module_11323.default();
  items[7] = new module_11324.default(flag);
  new module_11324.default(flag);
  items[8] = new module_11325.default(flag);
  new module_11325.default(flag);
  items[9] = new module_11326.default(flag);
  new module_11326.default(flag);
  items1 = [new module_11334.default(), , ];
  new module_11334.default();
  items1[1] = new module_11328.default();
  new module_11328.default();
  items1[2] = new module_11327.default();
  new module_11327.default();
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
  const _default = new module_11329.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11330.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11321.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11332.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11333.default();
  unshift5(_default4);
  return tmp;
}
const module_11317 = fn(_mod11317);
const module_11319 = fn(_mod11319);
const module_11320 = fn(_mod11320);
const module_11321 = fn(_mod11321);
const module_11322 = fn(_mod11322);
const module_11323 = fn(_mod11323);
const module_11324 = fn(_mod11324);
const module_11325 = fn(_mod11325);
const module_11326 = fn(_mod11326);
const module_11327 = fn(_mod11327);
const module_11328 = fn(_mod11328);
const module_11329 = fn(_mod11329);
const module_11330 = fn(_mod11330);
const module_11331 = fn(_mod11331);
const module_11332 = fn(_mod11332);
const module_11178 = fn(_mod11178);
const module_11333 = fn(_mod11333);
const module_11334 = fn(_mod11334);
const Chrono = _mod11145.Chrono;
const configuration = createConfiguration(false, false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11329.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11330.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11321.default();
unshift3(_default2);
let parsers3 = configuration.parsers;
let unshift4 = parsers3.unshift;
let _default3 = new module_11332.default();
unshift4(_default3);
let parsers4 = configuration.parsers;
let unshift5 = parsers4.unshift;
let _default4 = new module_11333.default();
unshift5(_default4);
const chrono = new Chrono(configuration);
const chrono1 = new _mod11145.Chrono(createConfiguration(true, false));
const chrono2 = new _mod11145.Chrono(createConfiguration(false, true));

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
