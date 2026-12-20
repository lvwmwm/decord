// Module ID: 21332
// Function ID: 21333
// Name: externalFingerprint
// Dependencies: [502, 5945, 572, 2]
// Exports: default

// Module 21332 (externalFingerprint)
import DispatcherDefault from "Dispatcher" /* 572 */;
import _mod5945 from "module_5945" /* 5945 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/auth/externalFingerprint.tsx");

export default function externalFingerprint(arg0) {
  if (!AuthenticationStore.isAuthenticated()) {
    const parse = _mod5945.parse;
    _mod5945;
    const obj = _mod5945;
    const fingerprint = parse(obj.extract(arg0)).fingerprint;
    if (null != fingerprint) {
      const obj3 = { type: "FINGERPRINT", fingerprint };
      const obj2 = DispatcherDefault;
      obj2.dispatch(obj3);
    }
  }
};
