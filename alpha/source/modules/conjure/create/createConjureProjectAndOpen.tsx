// Module ID: 19639
// Function ID: 19640
// Name: createConjureProjectAndOpen
// Dependencies: [5, 19640, 2]
// Exports: default

// Module 19639 (createConjureProjectAndOpen)
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import size from "module_2" /* 2 */;

let closure_1;

let obj = function _createConjureProjectAndOpen() {
  obj = _asyncToGenerator(async (arg0) => {
    let start = arg0;
    let c3 = 0;
    let c4 = 0;
    const iter = (async (arg0, value) => {
      if (c4 === 2) {
        c4 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          c4 = 2;
          if (0 === c3) {
            if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 3;
              return { value, done: true };
            } else {
              start = undefined;
              start = start.start;
              closure_1 = Object.assign(start, Object.assign({ start: 0 }));
              value = undefined;
              c3 = 1;
              c4 = 1;
              return { value: "format", done: true };
            }
          } else if (1 === c3) {
            if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 3;
              return { value, done: true };
            } else {
              c3 = 2;
              c4 = 1;
              const obj6 = { value: closure_130_0(closure_130_1[1])(closure_1), done: false };
              return obj6;
            }
          } else if (2 === c3) {
            if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 3;
              return { value, done: true };
            } else {
              c3 = 3;
              c4 = 1;
              const obj8 = { value: start(value), done: false };
              return obj8;
            }
          } else if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            return { value, done: true };
          } else {
            c4 = 3;
            return { value, done: true };
          }
        } catch (tmp17) {
          c4 = 3;
          throw tmp17;
        }
      }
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
