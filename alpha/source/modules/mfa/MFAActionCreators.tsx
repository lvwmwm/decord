// Module ID: 18183
// Function ID: 18184
// Name: mfa/MFAActionCreators
// Dependencies: [18184, 18185, 18194, 2]
// Exports: openMFAModal

// Module 18183 (mfa/MFAActionCreators)
import MFAConstants from "MFAConstants" /* 18184 */;
import MFA from "MFA" /* 18194 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const SELECT_NAMES = MFAConstants.SELECT_NAMES;
const result = size.fileFinishedImporting("modules/mfa/MFAActionCreators.tsx");

export function openMFAModal(methods, arg1, arg2) {
  let closure_0;
  _require = arg1;
  methods = methods.methods;
  methods.methods = methods.filter((type) => Object.hasOwn(SELECT_NAMES, type.type));
  let obj = require("MFAModal");
  obj.openMFAModal(methods, function finish(arg0) {
    const obj = MFA;
    return obj.trySubmit(arg0, closure_0);
  }, arg2);
}
