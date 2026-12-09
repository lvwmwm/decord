// Module ID: 10809
// Function ID: 10810
// Name: conjurePublishFailureMessage
// Dependencies: [1113, 4345, 1340, 2]
// Exports: conjurePublishSaveErrorMessage, default

// Module 10809 (conjurePublishFailureMessage)
import intl4 from "intl" /* 1113 */;
import V8APIError from "V8APIError" /* 1340 */;
import _modDef4345 from "module_4345" /* 4345 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/publish/conjurePublishFailureMessage.tsx");

export default function conjurePublishFailureMessage(detail) {
  let trimmed;
  if (detail.detail != null) {
    trimmed = str.trim();
  }
  if (null == trimmed) {
    let stringResult;
    if (20088 === detail.code) {
      const intl2 = intl4.intl;
      stringResult = intl2.string(_modDef4345.UXEDPw);
    } else {
      const intl = intl4.intl;
      stringResult = intl.string(_modDef4345.gMWZeG);
    }
    trimmed = stringResult;
  }
  return trimmed;
};
export const PREVIEW_BOT_NOT_INSTALLED_CODE = 20088;
export function conjurePublishSaveErrorMessage(status) {
  let num;
  status = undefined;
  if (status != null) {
    status = status.status;
  }
  if (typeof status === "number") {
    if (status >= 500) {
      const intl3 = intl4.intl;
      return intl3.string(_modDef4345.Fi7boI);
    }
  }
  if (status instanceof V8APIError.APIError) {
    try {
      const anyErrorMessageAndField = status.getAnyErrorMessageAndField();
      let trimmed;
      if (anyErrorMessageAndField != null) {
        if (anyErrorMessageAndField.error != null) {
          trimmed = str4.trim();
        }
      }
      if (null != trimmed) {
        if ("" !== tmp14) {
          return trimmed;
        }
      }
      if (typeof status.message === "string") {
        let trimmed1;
        const str8 = status.message;
        if ("" !== str8.trim()) {
          const str6 = status.message;
          trimmed1 = str6.trim();
        }
        return trimmed1;
      }
      const intl2 = tmp2(1113).intl;
      trimmed1 = intl2.string(_modDef4345.Fi7boI);
    } catch (err) {
    }
  } else {
    let body;
    if (status != null) {
      body = status.body;
    }
    if (null != body) {
      if (typeof body === "object") {
        try {
          const obj = { body, status: num };
          num = 400;
          const APIError = tmp2(1340).APIError;
          if (typeof status === "number") {
            num = status;
          }
          const self = this;
          const self2 = this;
          const aPIError = new APIError(obj);
          const anyErrorMessageAndField1 = aPIError.getAnyErrorMessageAndField();
          let trimmed2;
          if (anyErrorMessageAndField1 != null) {
            if (anyErrorMessageAndField1.error != null) {
              trimmed2 = str.trim();
            }
          }
          if (null != trimmed2) {
            if ("" !== tmp9) {
              return trimmed2;
            }
          }
          if (typeof body.message === "string") {
            if ("" !== body.message.trim()) {
              return body.message.trim();
            }
          }
        } catch (err) {
        }
      }
    }
    const intl = tmp2(1113).intl;
    return intl.string(_modDef4345.Fi7boI);
  }
}
