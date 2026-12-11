// Module ID: 10299
// Function ID: 10300
// Name: acomRetry
// Dependencies: [5, 10295, 1481, 2]
// Exports: retryACOMRequest

// Module 10299 (acomRetry)
import networkAwareRetryDefault from "networkAwareRetry" /* 1481 */;
import ErrorUtilsAll from "ErrorUtils" /* 10295 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import size from "module_2" /* 2 */;

let c5, c6, constants, importDefault;

function parseACOMErrorCode(message) {
  const obj = ErrorUtilsAll;
  const underlyingIOSError = obj.getUnderlyingIOSError(message);
  let match = null;
  if (null != underlyingIOSError) {
    match = re5.exec(underlyingIOSError);
  }
  if (null != match) {
    const _Number2 = Number;
    return Number(match[1]);
  } else {
    const _Error = Error;
    let match1 = null;
    if (message instanceof Error) {
      match1 = re5.exec(message.message);
    }
    let NumberResult = null;
    if (null != match1) {
      const _Number = Number;
      NumberResult = Number(match1[1]);
    }
    return NumberResult;
  }
}
let closure_4 = { REPEATED_REQUEST_REFERENCE_ID: 4000097, [4000097]: "REPEATED_REQUEST_REFERENCE_ID", RATE_LIMIT_EXCEEDED: 4290000, [4290000]: "RATE_LIMIT_EXCEEDED", GENERAL_INTERNAL_RETRYABLE: 5000001, [5000001]: "GENERAL_INTERNAL_RETRYABLE" };
const re5 = /code:\s*(\d{7})(?!\d)/;
const result = size.fileFinishedImporting("modules/billing/native/apple/acomRetry.tsx");

export { parseACOMErrorCode };
export function retryACOMRequest(arg0) {
  let closure_0;
  importDefault = arg0;
  let closure_1 = Date.now() + 60000;
  const tmp = networkAwareRetryDefault;
  const range = {
    maxAttempts: 3,
    min: 500,
    max: 4000,
    isRetryable(message) {
      let NumberResult;
      const obj = ErrorUtilsAll;
      const underlyingIOSError = obj.getUnderlyingIOSError(message);
      let match = null;
      if (null != underlyingIOSError) {
        match = re5.exec(underlyingIOSError);
      }
      if (null != match) {
        const _Number2 = Number;
        NumberResult = Number(match[1]);
      } else {
        const _Error = Error;
        let match1 = null;
        if (message instanceof Error) {
          match1 = re5.exec(message.message);
        }
        NumberResult = null;
        if (null != match1) {
          const _Number = Number;
          NumberResult = Number(match1[1]);
        }
      }
      let tmp9 = NumberResult === constants.GENERAL_INTERNAL_RETRYABLE || NumberResult === constants.RATE_LIMIT_EXCEEDED;
      if (tmp9) {
        const _Date = Date;
        tmp9 = Date.now() < closure_1;
      }
      return tmp9;
    },
    onlineTimeoutMs() {
      return closure_1 - Date.now();
    },
    onUserChange: "throwLastError"
  };
  return tmp(_asyncToGenerator(async (arg0, value) => {
    let error;
    let v3;
    if (c6 === 2) {
      c6 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      let c3;
      try {
        let obj4;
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
            let closure_2 = tmp;
            closure_1 = tmp4;
            c3 = 1;
            obj4 = { kind: "completed" };
            c5 = 2;
            c6 = 1;
            const obj5 = { value: error(), done: false };
            return obj5;
          }
        } else if (1 === c5) {
          c3 = 0;
          error = constants;
          if (c6(error) === constants.REPEATED_REQUEST_REFERENCE_ID) {
            const obj6 = { kind: "already_applied", error };
            c6 = 3;
            const obj7 = { value: obj6, done: true };
            return obj7;
          } else {
            throw error;
          }
        } else if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 0;
          c6 = 3;
          const obj8 = { value, done: true };
          return obj8;
        } else {
          obj4.value = value;
          c3 = 0;
          c6 = 3;
          const obj = { value: obj4, done: true };
          return obj;
        }
      } catch (tmp19) {
        constants = tmp19;
        if (0 === c3) {
          c6 = 3;
          throw tmp19;
        } else {
          c5 = 1;
        }
      }
    }
  }), range);
}
