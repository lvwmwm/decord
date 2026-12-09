// Module ID: 1255
// Function ID: 1256
// Name: ApexUnitUtils
// Dependencies: [502, 1256, 1257, 2]
// Exports: getInstallationUnitId, getUnitId

// Module 1255 (ApexUnitUtils)
import FingerprintUtils from "FingerprintUtils" /* 1256 */;
import GlobalUtils from "GlobalUtils" /* 1257 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/experiments/apex/ApexUnitUtils.tsx");

export function getInstallationUnitId() {
  const obj = FingerprintUtils;
  return obj.maybeExtractId(AuthenticationStore.getInstallationForTracking());
}
export function getUnitId(installation, guildId) {
  if ("guild" === installation) {
    return guildId.guildId;
  } else if ("user" === installation) {
    return AuthenticationStore.getId();
  } else if ("installation" === installation) {
    const obj2 = FingerprintUtils;
    let str2 = obj2.maybeExtractId(AuthenticationStore.getInstallationForTracking());
    if (str2 == null) {
      str2 = "";
    }
    return str2;
  } else {
    const obj = GlobalUtils;
    obj.assertNever(installation);
  }
}
