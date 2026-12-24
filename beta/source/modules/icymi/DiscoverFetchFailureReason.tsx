// Module ID: 9191
// Function ID: 9192
// Name: DiscoverFetchFailureReason
// Dependencies: [9190, 2]
// Exports: classifyDiscoverHttpFailure, getDiscoverFetchFailureErrorKind

// Module 9191 (DiscoverFetchFailureReason)
import DiscoverRequestDeadline from "DiscoverRequestDeadline" /* 9190 */;
import size from "module_2" /* 2 */;

let closure_2 = { 1: "status_1xx", 2: "status_2xx", 3: "status_3xx" };
const result = size.fileFinishedImporting("modules/icymi/DiscoverFetchFailureReason.tsx");

export function getDiscoverFetchFailureErrorKind(status) {
  let str = "non_object";
  if (null != status) {
    str = "non_object";
    if (typeof status === "object") {
      let str3;
      if ("status" in status) {
        if (typeof status.status === "number") {
          const _Number = Number;
          if (Number.isInteger(status.status)) {
            status = status.status;
            let str6 = "status_0";
            if (0 !== status) {
              const _Math = Math;
              let str7 = closure_2[Math.floor(Math, status / 100)];
              if (str7 == null) {
                str7 = "status_other";
              }
              str6 = str7;
            }
            str3 = str6;
          }
          str = str3;
        }
      }
      if (!("code" in status)) {
        const _TypeError = TypeError;
        let str4 = "type_error";
        if (!(status instanceof TypeError)) {
          const _Error = Error;
          let str5 = "no_status";
          if (status instanceof Error) {
            str5 = "error";
          }
          str4 = str5;
        }
        str3 = str4;
      } else {
        str3 = "error_code";
      }
    }
  }
  return str;
}
export function classifyDiscoverHttpFailure(code, c11) {
  if (code instanceof DiscoverRequestDeadline.DiscoverRequestDeadlineError) {
    return "deadline";
  } else {
    if (null != code) {
      if (typeof code === "object") {
        if ("code" in code) {
          if ("ABORTED" === code.code) {
            return null;
          }
        }
        if ("code" in code) {
          if ("ECONNABORTED" === code.code) {
            if ("timeout" in code) {
              if (null != code.timeout) {
                return "deadline";
              }
            }
          }
        }
        if ("parse" in code) {
          if (true === code.parse) {
            return "parse";
          }
        }
        if ("crossDomain" in code) {
          if (true === code.crossDomain) {
            return "network";
          }
        }
        if ("status" in code) {
          if (typeof code.status === "number") {
            const _Number = Number;
            if (Number.isInteger(code.status)) {
              const tmp2 = c11;
              if (!tmp2) {
                if (429 === code.status) {
                  if (!("headers" in code)) {
                    return "rate_limited_local";
                  }
                }
              }
              if (code.status >= 400) {
                if (code.status < 500) {
                  return "http_4xx";
                }
              }
              if (code.status >= 500) {
                if (code.status < 600) {
                  return "http_5xx";
                }
              }
            }
          }
        }
        return "unknown";
      }
    }
    return "unknown";
  }
}
