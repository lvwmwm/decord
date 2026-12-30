// Module ID: 8003
// Function ID: 8004
// Name: conjureLocalDev
// Dependencies: [2]
// Exports: getConjureTunnelWorkerOrigin, isConjureLocalDev

// Module 8003 (conjureLocalDev)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/connection/conjureLocalDev.tsx");

export function isConjureLocalDev() {
  function apiEndpointHostname() {
    let str = window.GLOBAL_ENV.API_ENDPOINT;
    if (str == null) {
      str = "";
    }
    let combined = str;
    if (str.startsWith("//")) {
      const _HermesInternal = HermesInternal;
      combined = "http:" + str;
    }
    try {
      const _URL = URL;
      const self = this;
      const self2 = this;
      const uRL = new URL(combined);
      return uRL.hostname;
    } catch (err) {
      return null;
    }
  }
  const _location = window.location;
  let origin;
  if (_location != null) {
    origin = _location.origin;
  }
  if ("http://localhost:3333" !== origin) {
    let str = "http://127.0.0.1:3333";
    if ("http://127.0.0.1:3333" !== origin) {
      return false;
    }
  }
  const tmp2 = apiEndpointHostname();
  let tmp3 = "localhost" === tmp2;
  if (!tmp3) {
    tmp3 = "127.0.0.1" === tmp2;
  }
  return tmp3;
}
export function getConjureTunnelWorkerOrigin() {
  return null;
}
