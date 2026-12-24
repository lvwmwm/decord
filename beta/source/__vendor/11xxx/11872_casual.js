// Module ID: 11872
// Function ID: 11873
// Name: casual
// Dependencies: [11873, 11875, 11876, 11877, 11878, 11879, 11880, 11881, 11882, 11883, 11884, 11885, 11886, 11887, 11888, 11734, 11889, 11890, 11701, 11741]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11872 (casual)
import _mod11701 from "module_11701" /* 11701 */;
import _mod11734 from "module_11734" /* 11734 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11741 */;
import _mod11873 from "module_11873" /* 11873 */;
import _mod11875 from "module_11875" /* 11875 */;
import _mod11876 from "module_11876" /* 11876 */;
import _mod11877 from "module_11877" /* 11877 */;
import _mod11878 from "module_11878" /* 11878 */;
import _mod11879 from "module_11879" /* 11879 */;
import _mod11880 from "module_11880" /* 11880 */;
import _mod11881 from "module_11881" /* 11881 */;
import _mod11882 from "module_11882" /* 11882 */;
import _mod11883 from "module_11883" /* 11883 */;
import _mod11884 from "module_11884" /* 11884 */;
import _mod11885 from "module_11885" /* 11885 */;
import _mod11886 from "module_11886" /* 11886 */;
import _mod11887 from "module_11887" /* 11887 */;
import _mod11888 from "module_11888" /* 11888 */;
import _mod11889 from "module_11889" /* 11889 */;
import _mod11890 from "module_11890" /* 11890 */;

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
  items = [new module_11734.default(flag2), , , , , , , , , ];
  new module_11734.default(flag2);
  items[1] = new module_11873.default();
  new module_11873.default();
  items[2] = new module_11875.default();
  new module_11875.default();
  items[3] = new module_11876.default();
  new module_11876.default();
  items[4] = new module_11887.default();
  new module_11887.default();
  items[5] = new module_11878.default();
  new module_11878.default();
  items[6] = new module_11879.default();
  new module_11879.default();
  items[7] = new module_11880.default(flag);
  new module_11880.default(flag);
  items[8] = new module_11881.default(flag);
  new module_11881.default(flag);
  items[9] = new module_11882.default(flag);
  new module_11882.default(flag);
  items1 = [new module_11890.default(), , ];
  new module_11890.default();
  items1[1] = new module_11884.default();
  new module_11884.default();
  items1[2] = new module_11883.default();
  new module_11883.default();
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
  const _default = new module_11885.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11886.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11877.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11888.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11889.default();
  unshift5(_default4);
  return tmp;
}
const module_11873 = fn(_mod11873);
const module_11875 = fn(_mod11875);
const module_11876 = fn(_mod11876);
const module_11877 = fn(_mod11877);
const module_11878 = fn(_mod11878);
const module_11879 = fn(_mod11879);
const module_11880 = fn(_mod11880);
const module_11881 = fn(_mod11881);
const module_11882 = fn(_mod11882);
const module_11883 = fn(_mod11883);
const module_11884 = fn(_mod11884);
const module_11885 = fn(_mod11885);
const module_11886 = fn(_mod11886);
const module_11887 = fn(_mod11887);
const module_11888 = fn(_mod11888);
const module_11734 = fn(_mod11734);
const module_11889 = fn(_mod11889);
const module_11890 = fn(_mod11890);
const Chrono = _mod11701.Chrono;
const configuration = createConfiguration(false, false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11885.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11886.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11877.default();
unshift3(_default2);
let parsers3 = configuration.parsers;
let unshift4 = parsers3.unshift;
let _default3 = new module_11888.default();
unshift4(_default3);
let parsers4 = configuration.parsers;
let unshift5 = parsers4.unshift;
let _default4 = new module_11889.default();
unshift5(_default4);
const chrono = new Chrono(configuration);
const chrono1 = new _mod11701.Chrono(createConfiguration(true, false));
const chrono2 = new _mod11701.Chrono(createConfiguration(false, true));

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
