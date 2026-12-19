// Module ID: 8099
// Function ID: 8100
// Name: getRequestFailureMessage
// Dependencies: [1114, 2]
// Exports: default

// Module 8099 (getRequestFailureMessage)
import intl4 from "intl" /* 1114 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/network/getRequestFailureMessage.tsx");

export default function getRequestFailureMessage(code) {
  let tmp = null;
  if (null != code) {
    tmp = null;
    if (typeof code === "object") {
      let stringResult;
      if ("code" in code) {
        if ("ECONNABORTED" === code.code) {
          if ("timeout" in code) {
            if (null != code.timeout) {
              const intl3 = intl4.intl;
              stringResult = intl3.string(intl4.t.kEzA9E);
            }
            tmp = stringResult;
          }
        }
      }
      if ("status" in code) {
        if (typeof code.status === "number") {
          if (code.status >= 500) {
            if (code.status < 600) {
              const intl2 = intl4.intl;
              stringResult = intl2.string(intl4.t.Bm7DFg);
            }
          }
        }
      }
      stringResult = null;
      if ("crossDomain" in code) {
        stringResult = null;
        if (true === code.crossDomain) {
          const intl = intl4.intl;
          stringResult = intl.string(intl4.t.VQeOps);
        }
      }
    }
  }
  return tmp;
};
