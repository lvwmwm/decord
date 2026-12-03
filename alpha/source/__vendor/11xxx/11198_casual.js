// Module ID: 11198
// Function ID: 11199
// Name: casual
// Dependencies: [11199, 11201, 11202, 11203, 11204, 11205, 11206, 11207, 11208, 11209, 11210, 11211, 11212, 11213, 11214, 11060, 11215, 11216, 11027, 11067]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11198 (casual)
import _mod11027 from "module_11027" /* 11027 */;
import _mod11060 from "module_11060" /* 11060 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11067 */;
import _mod11199 from "module_11199" /* 11199 */;
import _mod11201 from "module_11201" /* 11201 */;
import _mod11202 from "module_11202" /* 11202 */;
import _mod11203 from "module_11203" /* 11203 */;
import _mod11204 from "module_11204" /* 11204 */;
import _mod11205 from "module_11205" /* 11205 */;
import _mod11206 from "module_11206" /* 11206 */;
import _mod11207 from "module_11207" /* 11207 */;
import _mod11208 from "module_11208" /* 11208 */;
import _mod11209 from "module_11209" /* 11209 */;
import _mod11210 from "module_11210" /* 11210 */;
import _mod11211 from "module_11211" /* 11211 */;
import _mod11212 from "module_11212" /* 11212 */;
import _mod11213 from "module_11213" /* 11213 */;
import _mod11214 from "module_11214" /* 11214 */;
import _mod11215 from "module_11215" /* 11215 */;
import _mod11216 from "module_11216" /* 11216 */;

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
  items = [new module_11060.default(flag2), , , , , , , , , ];
  new module_11060.default(flag2);
  items[1] = new module_11199.default();
  new module_11199.default();
  items[2] = new module_11201.default();
  new module_11201.default();
  items[3] = new module_11202.default();
  new module_11202.default();
  items[4] = new module_11213.default();
  new module_11213.default();
  items[5] = new module_11204.default();
  new module_11204.default();
  items[6] = new module_11205.default();
  new module_11205.default();
  items[7] = new module_11206.default(flag);
  new module_11206.default(flag);
  items[8] = new module_11207.default(flag);
  new module_11207.default(flag);
  items[9] = new module_11208.default(flag);
  new module_11208.default(flag);
  items1 = [new module_11216.default(), , ];
  new module_11216.default();
  items1[1] = new module_11210.default();
  new module_11210.default();
  items1[2] = new module_11209.default();
  new module_11209.default();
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
  const _default = new module_11211.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11212.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11203.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11214.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11215.default();
  unshift5(_default4);
  return tmp;
}
const module_11199 = fn(_mod11199);
const module_11201 = fn(_mod11201);
const module_11202 = fn(_mod11202);
const module_11203 = fn(_mod11203);
const module_11204 = fn(_mod11204);
const module_11205 = fn(_mod11205);
const module_11206 = fn(_mod11206);
const module_11207 = fn(_mod11207);
const module_11208 = fn(_mod11208);
const module_11209 = fn(_mod11209);
const module_11210 = fn(_mod11210);
const module_11211 = fn(_mod11211);
const module_11212 = fn(_mod11212);
const module_11213 = fn(_mod11213);
const module_11214 = fn(_mod11214);
const module_11060 = fn(_mod11060);
const module_11215 = fn(_mod11215);
const module_11216 = fn(_mod11216);
const Chrono = _mod11027.Chrono;
const configuration = createConfiguration(false, false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11211.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11212.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11203.default();
unshift3(_default2);
let parsers3 = configuration.parsers;
let unshift4 = parsers3.unshift;
let _default3 = new module_11214.default();
unshift4(_default3);
let parsers4 = configuration.parsers;
let unshift5 = parsers4.unshift;
let _default4 = new module_11215.default();
unshift5(_default4);
const chrono = new Chrono(configuration);
const chrono1 = new _mod11027.Chrono(createConfiguration(true, false));
const chrono2 = new _mod11027.Chrono(createConfiguration(false, true));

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
