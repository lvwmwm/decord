// Module ID: 18118
// Function ID: 18119
// Name: mfa/MFAActionCreators
// Dependencies: [18119, 18120, 18129, 2]
// Exports: openMFAModal

// Module 18118 (mfa/MFAActionCreators)
import MFAConstants from "MFAConstants" /* 18119 */;
import MFA from "MFA" /* 18129 */;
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
