// Module ID: 16808
// Function ID: 16809
// Name: shareGuardianConnectLink
// Dependencies: [8280, 8940, 1113, 2876, 2]
// Exports: shareGuardianConnectLink

// Module 16808 (shareGuardianConnectLink)
import intl2 from "intl" /* 1113 */;
import _modDef2876 from "module_2876" /* 2876 */;
import FamilyCenterConstants from "FamilyCenterConstants" /* 8280 */;
import showShareActionSheet2 from "showShareActionSheet" /* 8940 */;
import size from "module_2" /* 2 */;

let closure_3 = FamilyCenterConstants.FAMILY_CENTER_REQUEST_QR_CODE_URL;
const result = size.fileFinishedImporting("modules/parent_tools/native/shareGuardianConnectLink.tsx");

export function shareGuardianConnectLink(stateFromStores, linkCode) {
  let intl;
  let username = stateFromStores.globalName;
  const tmp = closure_3(stateFromStores.id, linkCode);
  if (username == null) {
    username = stateFromStores.username;
  }
  const obj = { message: intl.formatToPlainString(_modDef2876.lVD5Nd, { username, url: tmp }) };
  const showShareActionSheet = showShareActionSheet2.showShareActionSheet;
  showShareActionSheet2;
  intl = intl2.intl;
  showShareActionSheet(obj, "Family Center Connect Guardian");
}
