// Module ID: 8033
// Function ID: 8034
// Name: reportConjureCoverState
// Dependencies: [5, 8034, 2]
// Exports: default

// Module 8033 (reportConjureCoverState)
import conjureWorkerFetch from "conjureWorkerFetch" /* 8034 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import size from "module_2" /* 2 */;

let obj = function _reportConjureCoverState() {
  obj = _asyncToGenerator(async (arg0, cleared) => {
    let closure_0 = arg0;
    let c3 = 0;
    let c2 = 0;
    return (async (arg0, value) => {
      let obj2;
      let obj6;
      if (c2 === 2) {
        c2 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp2 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        try {
          c2 = 2;
          if (0 === c3) {
            if (arg0 === 1) {
              c2 = 3;
              throw value;
            } else if (arg0 === 2) {
              c2 = 3;
              return { value, done: true };
            } else {
              const obj5 = { method: "POST", json: obj6 };
              c3 = 1;
              c2 = 1;
              obj6 = { cleared };
              const obj7 = { value: obj2.fetchConjureWorker(closure_0, "/agent/cover-state", obj5), done: false };
              obj2 = conjureWorkerFetch;
              return obj7;
            }
          } else if (arg0 === 1) {
            c2 = 3;
            throw value;
          } else if (arg0 === 2) {
            c2 = 3;
            return { value, done: true };
          } else {
            c2 = 3;
            return { value: "JSON", done: null };
          }
        } catch (tmp8) {
          c2 = 3;
          throw tmp8;
        }
      }
    })();
  });
  return obj(...arguments);
};
const result = size.fileFinishedImporting("modules/conjure/identity/reportConjureCoverState.tsx");

export default function reportConjureCoverState() {
  return obj(...arguments);
};
