// Module ID: 12070
// Function ID: 12071
// Name: casual
// Dependencies: [12071, 12073, 12074, 12075, 12076, 12077, 12078, 12079, 12080, 12081, 12082, 12083, 12084, 12085, 12086, 11932, 12087, 12088, 11899, 11939]
// Exports: createCasualConfiguration, parse, parseDate

// Module 12070 (casual)
import _mod11899 from "module_11899" /* 11899 */;
import _mod11932 from "module_11932" /* 11932 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11939 */;
import _mod12071 from "module_12071" /* 12071 */;
import _mod12073 from "module_12073" /* 12073 */;
import _mod12074 from "module_12074" /* 12074 */;
import _mod12075 from "module_12075" /* 12075 */;
import _mod12076 from "module_12076" /* 12076 */;
import _mod12077 from "module_12077" /* 12077 */;
import _mod12078 from "module_12078" /* 12078 */;
import _mod12079 from "module_12079" /* 12079 */;
import _mod12080 from "module_12080" /* 12080 */;
import _mod12081 from "module_12081" /* 12081 */;
import _mod12082 from "module_12082" /* 12082 */;
import _mod12083 from "module_12083" /* 12083 */;
import _mod12084 from "module_12084" /* 12084 */;
import _mod12085 from "module_12085" /* 12085 */;
import _mod12086 from "module_12086" /* 12086 */;
import _mod12087 from "module_12087" /* 12087 */;
import _mod12088 from "module_12088" /* 12088 */;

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
  items = [new module_11932.default(flag2), , , , , , , , , ];
  new module_11932.default(flag2);
  items[1] = new module_12071.default();
  new module_12071.default();
  items[2] = new module_12073.default();
  new module_12073.default();
  items[3] = new module_12074.default();
  new module_12074.default();
  items[4] = new module_12085.default();
  new module_12085.default();
  items[5] = new module_12076.default();
  new module_12076.default();
  items[6] = new module_12077.default();
  new module_12077.default();
  items[7] = new module_12078.default(flag);
  new module_12078.default(flag);
  items[8] = new module_12079.default(flag);
  new module_12079.default(flag);
  items[9] = new module_12080.default(flag);
  new module_12080.default(flag);
  items1 = [new module_12088.default(), , ];
  new module_12088.default();
  items1[1] = new module_12082.default();
  new module_12082.default();
  items1[2] = new module_12081.default();
  new module_12081.default();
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
  const _default = new module_12083.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_12084.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_12075.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_12086.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_12087.default();
  unshift5(_default4);
  return tmp;
}
const module_12071 = fn(_mod12071);
const module_12073 = fn(_mod12073);
const module_12074 = fn(_mod12074);
const module_12075 = fn(_mod12075);
const module_12076 = fn(_mod12076);
const module_12077 = fn(_mod12077);
const module_12078 = fn(_mod12078);
const module_12079 = fn(_mod12079);
const module_12080 = fn(_mod12080);
const module_12081 = fn(_mod12081);
const module_12082 = fn(_mod12082);
const module_12083 = fn(_mod12083);
const module_12084 = fn(_mod12084);
const module_12085 = fn(_mod12085);
const module_12086 = fn(_mod12086);
const module_11932 = fn(_mod11932);
const module_12087 = fn(_mod12087);
const module_12088 = fn(_mod12088);
const Chrono = _mod11899.Chrono;
const configuration = createConfiguration(false, false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_12083.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_12084.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_12075.default();
unshift3(_default2);
let parsers3 = configuration.parsers;
let unshift4 = parsers3.unshift;
let _default3 = new module_12086.default();
unshift4(_default3);
let parsers4 = configuration.parsers;
let unshift5 = parsers4.unshift;
let _default4 = new module_12087.default();
unshift5(_default4);
const chrono = new Chrono(configuration);
const chrono1 = new _mod11899.Chrono(createConfiguration(true, false));
const chrono2 = new _mod11899.Chrono(createConfiguration(false, true));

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
