// Module ID: 12591
// Function ID: 12592
// Name: FamilyCenterModalRequestRouting
// Dependencies: [5, 8342, 8405, 8343, 5915, 2]
// Exports: resolveConnectionPrereqTarget

// Module 12591 (FamilyCenterModalRequestRouting)
import FamilyCenterActionCreatorsDefault from "FamilyCenterActionCreators" /* 8343 */;
import FamilyCenterUtils from "FamilyCenterUtils" /* 8405 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import FamilyCenterConstants from "FamilyCenterConstants" /* 8342 */;
import size from "module_2" /* 2 */;

let c7, c8, closure_6;

let FamilyCenterFailureCode;
let closure_4;
function getConnectionPrereqTarget(teen_identity) {
  let obj3;
  let obj6;
  let obj8;
  let tmp;
  if ("ready" in teen_identity) {
    const obj2 = { section: frozen.REQUEST, params: obj3 };
    tmp = obj2;
    obj3 = { teenIdentity: teen_identity.teen_identity };
  } else if ("invalid_link_code" in teen_identity) {
    tmp = { section: frozen.INVALID_CODE };
    const obj4 = { section: frozen.INVALID_CODE };
  } else if ("already_connected" in teen_identity) {
    const obj5 = { section: frozen.ERROR, params: obj6 };
    tmp = obj5;
    obj6 = { failureCode: FamilyCenterFailureCode.ALREADY_CONNECTED };
  } else if ("verified_teen_blocked" in teen_identity) {
    tmp = { section: frozen.MUST_BE_ADULT };
    const obj7 = { section: frozen.MUST_BE_ADULT };
  } else if ("requires_adult_verification" in teen_identity) {
    obj = { section: frozen.CONFIRM_AGE, params: obj8 };
    tmp = obj;
    obj8 = { teenIdentity: teen_identity.teen_identity };
  } else {
    tmp = obj;
  }
  return tmp;
}
function getRequestErrorTarget(code) {
  let obj3;
  let obj4;
  if (code.code === React3) {
    obj = { section: frozen.INVALID_CODE };
    const obj2 = { section: frozen.INVALID_CODE };
  } else {
    obj = { section: frozen.ERROR, params: obj4 };
    obj4 = { failureCode: obj3.getFailureCodeForAPIError(code) };
    obj3 = FamilyCenterUtils;
  }
  return obj;
}
let obj = function _resolveConnectionPrereqTarget() {
  obj = _asyncToGenerator(async function(arg0, value) {
    let obj4;
    let closure_0 = arg0;
    let closure_1 = value;
    if (c8 === 2) {
      c8 = 3;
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
      let c5;
      try {
        let closure_2;
        c8 = 2;
        if (0 === c7) {
          if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            c8 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_4 = tmp;
            let closure_3 = tmp4;
            c5 = 1;
            closure_2 = getConnectionPrereqTarget;
            c7 = 2;
            c8 = 1;
            const obj5 = { value: obj4.getConnectionPrerequisites(closure_0, closure_1), done: false };
            obj4 = FamilyCenterActionCreatorsDefault;
            return obj5;
          }
        } else if (1 === c7) {
          c5 = 0;
          closure_0 = closure_6;
          const self = this;
          const self2 = this;
          const aPIError = new closure_132_0(closure_132_2[4]).APIError(closure_0);
          c8 = 3;
          const obj6 = { value: closure_132_9(aPIError), done: true };
          return obj6;
        } else if (arg0 === 1) {
          c8 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 0;
          c8 = 3;
          const obj7 = { value, done: true };
          return obj7;
        } else {
          c5 = 0;
          c8 = 3;
          obj = { value: closure_2(value), done: true };
          return obj;
        }
      } catch (tmp21) {
        closure_6 = tmp21;
        if (0 === c5) {
          c8 = 3;
          throw tmp21;
        } else {
          c7 = 1;
        }
      }
    }
  });
  return obj(...arguments);
};
({ FAMILY_CENTER_INVALID_LINK_CODE_ERROR_CODE: closure_4, FamilyCenterFailureCode } = FamilyCenterConstants);
const frozen = Object.freeze({ PREREQ_LOADING: "PREREQ_LOADING", CONFIRM_AGE: "CONFIRM_AGE", VERIFYING: "VERIFYING", REQUEST: "REQUEST", SENT: "SENT", ERROR: "ERROR", INVALID_CODE: "INVALID_CODE", MUST_BE_ADULT: "MUST_BE_ADULT" });
obj = { section: frozen.ERROR, params: { failureCode: FamilyCenterFailureCode.GENERIC_ERROR } };
const result = size.fileFinishedImporting("modules/parent_tools/FamilyCenterModalRequestRouting.tsx");

export const FamilyCenterModalRequestSections = frozen;
export { getConnectionPrereqTarget };
export { getRequestErrorTarget };
export function resolveConnectionPrereqTarget() {
  return obj(...arguments);
}
