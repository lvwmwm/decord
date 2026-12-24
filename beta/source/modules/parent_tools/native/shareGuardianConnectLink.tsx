// Module ID: 15776
// Function ID: 15777
// Name: shareGuardianConnectLink
// Dependencies: [8515, 9204, 1114, 2933, 2]
// Exports: shareGuardianConnectLink

// Module 15776 (shareGuardianConnectLink)
import intl2 from "intl" /* 1114 */;
import _modDef2933 from "module_2933" /* 2933 */;
import FamilyCenterConstants from "FamilyCenterConstants" /* 8515 */;
import showShareActionSheet2 from "showShareActionSheet" /* 9204 */;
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
  const obj = { message: intl.formatToPlainString(_modDef2933.lVD5Nd, { username, url: tmp }) };
  const showShareActionSheet = showShareActionSheet2.showShareActionSheet;
  showShareActionSheet2;
  intl = intl2.intl;
  showShareActionSheet(obj, "Family Center Connect Guardian");
}
