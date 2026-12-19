// Module ID: 19559
// Function ID: 19560
// Name: conjureSecretsRequests
// Dependencies: [5, 1114, 4434, 11008, 2]
// Exports: conjureSecretsSaveErrorMessage, submitProjectSecrets

// Module 19559 (conjureSecretsRequests)
import intl2 from "intl" /* 1114 */;
import _modDef4434 from "module_4434" /* 4434 */;
import conjureWorkerFetch from "conjureWorkerFetch" /* 11008 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import size from "module_2" /* 2 */;

let closure_2, closure_3;

let obj = function _submitProjectSecrets() {
  obj = _asyncToGenerator(async (arg0, json) => {
    let closure_0 = arg0;
    let c5 = 0;
    let c6 = 0;
    let c4 = 0;
    return (async function(arg0, value) {
      let obj4;
      if (c6 === 2) {
        c6 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "JSON", done: "+95" };
        }
      } else {
        try {
          c6 = 2;
          if (0 === c5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              return { value, done: true };
            } else {
              closure_3 = tmp;
              closure_0 = undefined;
              json = undefined;
              closure_2 = undefined;
              c5 = 1;
              c6 = 1;
              const obj5 = { method: "PUT", json };
              const obj6 = { value: obj4.fetchConjureWorker(closure_0, "/agent/secrets", obj5), done: false };
              obj4 = conjureWorkerFetch;
              return obj6;
            }
          } else {
            if (1 === c5) {
              if (arg0 === 1) {
                c6 = 3;
                throw value;
              } else if (arg0 === 2) {
                c6 = 3;
                return { value, done: true };
              } else {
                closure_0 = value;
                if (410 === closure_0.status) {
                  const self2 = this;
                  throw new closure_131_5("secret request expired");
                } else if (closure_0.ok) {
                  c6 = 3;
                  return { value: "JSON", done: "+95" };
                } else {
                  json = null;
                  c4 = 1;
                  c5 = 3;
                  c6 = 1;
                  const obj8 = { value: closure_0.text(), done: false };
                  return obj8;
                }
              }
            } else if (2 === c5) {
              c4 = 0;
            } else if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 0;
              c6 = 3;
              return { value, done: true };
            } else {
              closure_2 = value.trim();
              const tmp7 = "" !== closure_2 && closure_2.length <= 300 && !closure_2.startsWith("<");
              if (tmp7) {
                json = closure_2;
              }
              c4 = 0;
            }
            const self = this;
            throw new closure_131_6(closure_0.status, json);
          }
        } catch (tmp31) {
          if (0 === c4) {
            c6 = 3;
            throw tmp31;
          } else {
            c5 = 2;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
const re4 = /^secret "([A-Z][A-Z0-9_]{0,63})" /;
class ConjureSecretRequestExpiredError extends Error {
}
class ConjureSecretSaveError extends Error {
  constructor(status, detail) {
    const tmp3 = new tmp(concat(status, ")"), tmp2, concat);
    tmp3.status = status;
    tmp3.detail = detail;
    return tmp3;
  }
}
const result = size.fileFinishedImporting("modules/conjure/secrets/conjureSecretsRequests.tsx");

export { ConjureSecretRequestExpiredError };
export { ConjureSecretSaveError };
export function conjureSecretsSaveErrorMessage(detail, fields) {
  if (detail instanceof ConjureSecretSaveError) {
    if (null != detail.detail) {
      const match = re4.exec(detail.detail);
      if (null != match) {
        if (null != fields) {
          const found = fields.find((name) => name.name === match[1]);
          if (null != found) {
            detail = detail.detail;
            const _HermesInternal = HermesInternal;
            return "\"" + found.label + "\"" + detail.slice(match[0].length - 1);
          }
        }
      }
      return detail.detail;
    }
  }
  const intl = intl2.intl;
  return intl.string(_modDef4434.IrMuew);
}
export function submitProjectSecrets() {
  return obj(...arguments);
}
