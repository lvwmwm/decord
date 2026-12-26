// Module ID: 21478
// Function ID: 21479
// Name: externalFingerprint
// Dependencies: [502, 6043, 572, 2]
// Exports: default

// Module 21478 (externalFingerprint)
import DispatcherDefault from "Dispatcher" /* 572 */;
import _mod6043 from "module_6043" /* 6043 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/auth/externalFingerprint.tsx");

export default function externalFingerprint(arg0) {
  if (!AuthenticationStore.isAuthenticated()) {
    const parse = _mod6043.parse;
    _mod6043;
    const obj = _mod6043;
    const fingerprint = parse(obj.extract(arg0)).fingerprint;
    if (null != fingerprint) {
      const obj3 = { type: "FINGERPRINT", fingerprint };
      const obj2 = DispatcherDefault;
      obj2.dispatch(obj3);
    }
  }
};
