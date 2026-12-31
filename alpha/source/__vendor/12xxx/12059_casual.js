// Module ID: 12059
// Function ID: 12060
// Name: casual
// Dependencies: [12060, 12062, 12063, 12064, 12065, 12066, 12067, 12068, 12069, 12070, 12071, 12072, 12073, 12074, 12075, 11921, 12076, 12077, 11888, 11928]
// Exports: createCasualConfiguration, parse, parseDate

// Module 12059 (casual)
import _mod11888 from "module_11888" /* 11888 */;
import _mod11921 from "module_11921" /* 11921 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11928 */;
import _mod12060 from "module_12060" /* 12060 */;
import _mod12062 from "module_12062" /* 12062 */;
import _mod12063 from "module_12063" /* 12063 */;
import _mod12064 from "module_12064" /* 12064 */;
import _mod12065 from "module_12065" /* 12065 */;
import _mod12066 from "module_12066" /* 12066 */;
import _mod12067 from "module_12067" /* 12067 */;
import _mod12068 from "module_12068" /* 12068 */;
import _mod12069 from "module_12069" /* 12069 */;
import _mod12070 from "module_12070" /* 12070 */;
import _mod12071 from "module_12071" /* 12071 */;
import _mod12072 from "module_12072" /* 12072 */;
import _mod12073 from "module_12073" /* 12073 */;
import _mod12074 from "module_12074" /* 12074 */;
import _mod12075 from "module_12075" /* 12075 */;
import _mod12076 from "module_12076" /* 12076 */;
import _mod12077 from "module_12077" /* 12077 */;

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
  items = [new module_11921.default(flag2), , , , , , , , , ];
  new module_11921.default(flag2);
  items[1] = new module_12060.default();
  new module_12060.default();
  items[2] = new module_12062.default();
  new module_12062.default();
  items[3] = new module_12063.default();
  new module_12063.default();
  items[4] = new module_12074.default();
  new module_12074.default();
  items[5] = new module_12065.default();
  new module_12065.default();
  items[6] = new module_12066.default();
  new module_12066.default();
  items[7] = new module_12067.default(flag);
  new module_12067.default(flag);
  items[8] = new module_12068.default(flag);
  new module_12068.default(flag);
  items[9] = new module_12069.default(flag);
  new module_12069.default(flag);
  items1 = [new module_12077.default(), , ];
  new module_12077.default();
  items1[1] = new module_12071.default();
  new module_12071.default();
  items1[2] = new module_12070.default();
  new module_12070.default();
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
  const _default = new module_12072.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_12073.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_12064.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_12075.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_12076.default();
  unshift5(_default4);
  return tmp;
}
const module_12060 = fn(_mod12060);
const module_12062 = fn(_mod12062);
const module_12063 = fn(_mod12063);
const module_12064 = fn(_mod12064);
const module_12065 = fn(_mod12065);
const module_12066 = fn(_mod12066);
const module_12067 = fn(_mod12067);
const module_12068 = fn(_mod12068);
const module_12069 = fn(_mod12069);
const module_12070 = fn(_mod12070);
const module_12071 = fn(_mod12071);
const module_12072 = fn(_mod12072);
const module_12073 = fn(_mod12073);
const module_12074 = fn(_mod12074);
const module_12075 = fn(_mod12075);
const module_11921 = fn(_mod11921);
const module_12076 = fn(_mod12076);
const module_12077 = fn(_mod12077);
const Chrono = _mod11888.Chrono;
const configuration = createConfiguration(false, false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_12072.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_12073.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_12064.default();
unshift3(_default2);
let parsers3 = configuration.parsers;
let unshift4 = parsers3.unshift;
let _default3 = new module_12075.default();
unshift4(_default3);
let parsers4 = configuration.parsers;
let unshift5 = parsers4.unshift;
let _default4 = new module_12076.default();
unshift5(_default4);
const chrono = new Chrono(configuration);
const chrono1 = new _mod11888.Chrono(createConfiguration(true, false));
const chrono2 = new _mod11888.Chrono(createConfiguration(false, true));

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
