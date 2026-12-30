// Module ID: 21532
// Function ID: 21533
// Name: externalFingerprint
// Dependencies: [502, 6044, 572, 2]
// Exports: default

// Module 21532 (externalFingerprint)
import DispatcherDefault from "Dispatcher" /* 572 */;
import _mod6044 from "module_6044" /* 6044 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/auth/externalFingerprint.tsx");

export default function externalFingerprint(arg0) {
  if (!AuthenticationStore.isAuthenticated()) {
    const parse = _mod6044.parse;
    _mod6044;
    const obj = _mod6044;
    const fingerprint = parse(obj.extract(arg0)).fingerprint;
    if (null != fingerprint) {
      const obj3 = { type: "FINGERPRINT", fingerprint };
      const obj2 = DispatcherDefault;
      obj2.dispatch(obj3);
    }
  }
};
