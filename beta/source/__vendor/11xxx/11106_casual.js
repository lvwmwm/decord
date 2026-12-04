// Module ID: 11106
// Function ID: 11107
// Name: casual
// Dependencies: [11107, 11109, 11110, 11111, 11112, 11113, 11114, 11115, 11116, 11117, 11118, 11119, 11120, 11121, 11122, 10968, 11123, 11124, 10935, 10975]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11106 (casual)
import _mod10935 from "module_10935" /* 10935 */;
import _mod10968 from "module_10968" /* 10968 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 10975 */;
import _mod11107 from "module_11107" /* 11107 */;
import _mod11109 from "module_11109" /* 11109 */;
import _mod11110 from "module_11110" /* 11110 */;
import _mod11111 from "module_11111" /* 11111 */;
import _mod11112 from "module_11112" /* 11112 */;
import _mod11113 from "module_11113" /* 11113 */;
import _mod11114 from "module_11114" /* 11114 */;
import _mod11115 from "module_11115" /* 11115 */;
import _mod11116 from "module_11116" /* 11116 */;
import _mod11117 from "module_11117" /* 11117 */;
import _mod11118 from "module_11118" /* 11118 */;
import _mod11119 from "module_11119" /* 11119 */;
import _mod11120 from "module_11120" /* 11120 */;
import _mod11121 from "module_11121" /* 11121 */;
import _mod11122 from "module_11122" /* 11122 */;
import _mod11123 from "module_11123" /* 11123 */;
import _mod11124 from "module_11124" /* 11124 */;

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
  items = [new module_10968.default(flag2), , , , , , , , , ];
  new module_10968.default(flag2);
  items[1] = new module_11107.default();
  new module_11107.default();
  items[2] = new module_11109.default();
  new module_11109.default();
  items[3] = new module_11110.default();
  new module_11110.default();
  items[4] = new module_11121.default();
  new module_11121.default();
  items[5] = new module_11112.default();
  new module_11112.default();
  items[6] = new module_11113.default();
  new module_11113.default();
  items[7] = new module_11114.default(flag);
  new module_11114.default(flag);
  items[8] = new module_11115.default(flag);
  new module_11115.default(flag);
  items[9] = new module_11116.default(flag);
  new module_11116.default(flag);
  items1 = [new module_11124.default(), , ];
  new module_11124.default();
  items1[1] = new module_11118.default();
  new module_11118.default();
  items1[2] = new module_11117.default();
  new module_11117.default();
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
  const _default = new module_11119.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11120.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11111.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11122.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11123.default();
  unshift5(_default4);
  return tmp;
}
const module_11107 = fn(_mod11107);
const module_11109 = fn(_mod11109);
const module_11110 = fn(_mod11110);
const module_11111 = fn(_mod11111);
const module_11112 = fn(_mod11112);
const module_11113 = fn(_mod11113);
const module_11114 = fn(_mod11114);
const module_11115 = fn(_mod11115);
const module_11116 = fn(_mod11116);
const module_11117 = fn(_mod11117);
const module_11118 = fn(_mod11118);
const module_11119 = fn(_mod11119);
const module_11120 = fn(_mod11120);
const module_11121 = fn(_mod11121);
const module_11122 = fn(_mod11122);
const module_10968 = fn(_mod10968);
const module_11123 = fn(_mod11123);
const module_11124 = fn(_mod11124);
const Chrono = _mod10935.Chrono;
const configuration = createConfiguration(false, false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11119.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11120.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11111.default();
unshift3(_default2);
let parsers3 = configuration.parsers;
let unshift4 = parsers3.unshift;
let _default3 = new module_11122.default();
unshift4(_default3);
let parsers4 = configuration.parsers;
let unshift5 = parsers4.unshift;
let _default4 = new module_11123.default();
unshift5(_default4);
const chrono = new Chrono(configuration);
const chrono1 = new _mod10935.Chrono(createConfiguration(true, false));
const chrono2 = new _mod10935.Chrono(createConfiguration(false, true));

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
