// Module ID: 19515
// Function ID: 19516
// Name: createConjureProjectAndOpen
// Dependencies: [5, 19516, 2]
// Exports: default

// Module 19515 (createConjureProjectAndOpen)
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import size from "module_2" /* 2 */;

let closure_1, value;

let obj = function _createConjureProjectAndOpen() {
  obj = _asyncToGenerator(async (arg0) => {
    let start = arg0;
    let c3 = 0;
    let c4 = 0;
    const iter = (async (arg0) => {
      start = start.start;
      closure_1 = Object.assign(start, Object.assign({ start: 0 }));
      await "formatToPlainString";
      value = await closure_130_0(closure_130_1[1])(closure_1);
      await start(value);
      return value;
    })();
    iter.next();
    return iter;
  });
  return obj(...arguments);
};
const result = size.fileFinishedImporting("modules/conjure/create/createConjureProjectAndOpen.tsx");

export default function createConjureProjectAndOpen() {
  return obj(...arguments);
};
