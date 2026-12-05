// Module ID: 16685
// Function ID: 16686
// Name: shareGuardianConnectLink
// Dependencies: [8306, 8965, 1113, 2904, 2]
// Exports: shareGuardianConnectLink

// Module 16685 (shareGuardianConnectLink)
import intl2 from "intl" /* 1113 */;
import _modDef2904 from "module_2904" /* 2904 */;
import FamilyCenterConstants from "FamilyCenterConstants" /* 8306 */;
import showShareActionSheet2 from "showShareActionSheet" /* 8965 */;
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
  const obj = { message: intl.formatToPlainString(_modDef2904.lVD5Nd, { username, url: tmp }) };
  const showShareActionSheet = showShareActionSheet2.showShareActionSheet;
  showShareActionSheet2;
  intl = intl2.intl;
  showShareActionSheet(obj, "Family Center Connect Guardian");
}
