// Module ID: 7920
// Function ID: 7921
// Name: ConjureShareDemo
// Dependencies: [5, 7894, 5391, 2]
// Exports: prepareShareDemo

// Module 7920 (ConjureShareDemo)
import utils_FunctionUtils from "utils/FunctionUtils" /* 5391 */;
import ConjureWorkerTickets from "ConjureWorkerTickets" /* 7894 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import size from "module_2" /* 2 */;

let c2, c3;

let obj = function _requestDemo() {
  obj = _asyncToGenerator(async function(arg0, value) {
    let obj4;
    let closure_0 = arg0;
    if (c3 === 2) {
      c3 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: "+95" };
      }
    } else {
      try {
        let ticket;
        let baseUrl;
        c3 = 2;
        if (0 === c2) {
          if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_1 = tmp;
            closure_0 = undefined;
            ticket = undefined;
            baseUrl = undefined;
            c2 = 1;
            c3 = 1;
            const obj5 = { value: obj4.mintWorkerTicket(closure_0), done: false };
            obj4 = ConjureWorkerTickets;
            return obj5;
          }
        } else if (1 === tmp4) {
          if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj6 = { value, done: true };
            return obj6;
          } else {
            closure_0 = value;
            ticket = closure_0.ticket;
            baseUrl = closure_0.baseUrl;
            const _fetch = fetch;
            const _URLSearchParams = URLSearchParams;
            const obj7 = { ticket };
            const self = this;
            const self2 = this;
            const uRLSearchParams = new URLSearchParams(obj7);
            const _HermesInternal = HermesInternal;
            c2 = 2;
            c3 = 1;
            const obj8 = { value: fetch("" + baseUrl + "/agent/share-demo?" + uRLSearchParams, { method: "POST" }), done: false };
            return obj8;
          }
        } else if (arg0 === 1) {
          c3 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 3;
          obj = { value, done: true };
          return obj;
        } else {
          c3 = 3;
          return { value: "JSON", done: "+95" };
        }
      } catch (tmp8) {
        c3 = 3;
        throw tmp8;
      }
    }
  });
  return obj(...arguments);
};
const result = size.fileFinishedImporting("modules/conjure/share/ConjureShareDemo.tsx");

export function prepareShareDemo(arg0) {
  function requestDemo() {
    return obj(...arguments);
  }
  obj = utils_FunctionUtils;
  obj.ignoreErrors(requestDemo(arg0));
}
