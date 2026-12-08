// Module ID: 8935
// Function ID: 8936
// Name: DiscoverFetchFailureReason
// Dependencies: [8934, 2]
// Exports: classifyDiscoverHttpFailure

// Module 8935 (DiscoverFetchFailureReason)
import DiscoverRequestDeadline from "DiscoverRequestDeadline" /* 8934 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/icymi/DiscoverFetchFailureReason.tsx");

export function classifyDiscoverHttpFailure(code, c10) {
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
              const tmp2 = c10;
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
