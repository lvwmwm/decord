// Module ID: 19266
// Function ID: 19267
// Name: conjureArchiveRequests
// Dependencies: [5, 15290, 10937, 1114, 4451, 2]
// Exports: describeImportFailure, exportProjectArchive, importProjectArchive

// Module 19266 (conjureArchiveRequests)
import intl4 from "intl" /* 1114 */;
import _modDef4451 from "module_4451" /* 4451 */;
import conjureWorkerFetch from "conjureWorkerFetch" /* 15290 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import size from "module_2" /* 2 */;

let c6;

let obj = function _exportProjectArchive() {
  obj = _asyncToGenerator(async (arg0, name) => {
    let closure_0 = arg0;
    let c4 = 0;
    let c5 = 0;
    return (async function(arg0, value) {
      let obj5;
      let obj6;
      if (c5 === 2) {
        c5 = 3;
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
          c5 = 2;
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              return { value, done: true };
            } else {
              closure_3 = tmp4;
              closure_2 = tmp;
              closure_0 = undefined;
              const obj4 = { query: obj6 };
              c4 = 1;
              c5 = 1;
              obj6 = { name };
              const obj7 = { value: obj5.fetchConjureWorker(closure_0, "/agent/export", obj4), done: false };
              obj5 = conjureWorkerFetch;
              return obj7;
            }
          } else if (1 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              return { value, done: true };
            } else {
              closure_0 = value;
              if (closure_0.ok) {
                c4 = 2;
                c5 = 1;
                const obj9 = { value: closure_0.blob(), done: false };
                return obj9;
              } else {
                const self = this;
                throw new closure_131_4(closure_0.status);
              }
            }
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            return { value, done: true };
          } else {
            c5 = 3;
            return { value, done: true };
          }
        } catch (tmp16) {
          c5 = 3;
          throw tmp16;
        }
      }
    })();
  });
  return obj(...arguments);
};
obj = function _importProjectArchive() {
  obj = _asyncToGenerator(async function(arg0, value, arg2) {
    let closure_1;
    let obj8;
    let closure_0 = arg0;
    let closure_2 = arg2;
    if (c6 === 2) {
      c6 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        let fileName;
        c6 = 2;
        if (0 === c5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_4 = tmp;
            let closure_3 = tmp2;
            fileName = closure_2;
            closure_2 = undefined;
            const request = { method: "POST", headers: { "content-type": "application/octet-stream" }, body: fileName };
            c5 = 1;
            c6 = 1;
            const obj4 = { value: obj8.fetchConjureWorker(closure_0, "/agent/import", request), done: false };
            obj8 = conjureWorkerFetch;
            return obj4;
          }
        } else if (1 === tmp5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            closure_2 = value;
            if (closure_2.ok) {
              const sendConjureScopeMigrationMessage = closure_132_0(closure_132_2[2]).sendConjureScopeMigrationMessage;
              const tmp10 = closure_132_0(closure_132_2[2]);
              const intl = closure_132_0(closure_132_2[3]).intl;
              const obj6 = { fileName };
              c5 = 2;
              c6 = 1;
              const obj7 = { value: sendConjureScopeMigrationMessage(closure_0, intl.formatToPlainString(closure_132_1(closure_132_2[4])["aiu+vS"], obj6)), done: false };
              return obj7;
            } else {
              const self = this;
              throw new closure_132_5(closure_2.status);
            }
          }
        } else if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 3;
          obj = { value, done: true };
          return obj;
        } else {
          c6 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp17) {
        c6 = 3;
        throw tmp17;
      }
    }
  });
  return obj(...arguments);
};
class ConjureExportError extends Error {
  constructor(status) {
    const tmp3 = new tmp(concat(status, ")"), tmp2, concat);
    tmp3.status = status;
    return tmp3;
  }
}
class ConjureImportError extends Error {
  constructor(status) {
    const tmp3 = new tmp(concat(status, ")"), tmp2, concat);
    tmp3.status = status;
    return tmp3;
  }
}
const result = size.fileFinishedImporting("modules/conjure/archive/conjureArchiveRequests.tsx");

export { ConjureExportError };
export { ConjureImportError };
export function exportProjectArchive() {
  return obj(...arguments);
}
export function importProjectArchive() {
  return obj(...arguments);
}
export function describeImportFailure(importError) {
  let stringResult;
  let status = null;
  if (importError instanceof ConjureImportError) {
    status = importError.status;
  }
  if (409 === status) {
    const intl3 = intl4.intl;
    stringResult = intl3.string(_modDef4451.I94Q7H);
  } else if (400 === status) {
    const intl2 = intl4.intl;
    stringResult = intl2.string(_modDef4451.ZXWxwN);
  } else {
    const intl = intl4.intl;
    stringResult = intl.string(_modDef4451["Q+l4Hv"]);
  }
  return stringResult;
}
