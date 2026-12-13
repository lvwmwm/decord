// Module ID: 17865
// Function ID: 17866
// Name: mfa/MFAActionCreators
// Dependencies: [17866, 17867, 17876, 2]
// Exports: openMFAModal

// Module 17865 (mfa/MFAActionCreators)
import MFAConstants from "MFAConstants" /* 17866 */;
import MFA from "MFA" /* 17876 */;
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
