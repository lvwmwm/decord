// Module ID: 12817
// Function ID: 12818
// Name: GameOrganizationLinkUnavailableActionSheet
// Dependencies: [21, 11004, 7817, 1114, 2769, 2]
// Exports: default

// Module 12817 (GameOrganizationLinkUnavailableActionSheet)
import Fragment from "Fragment" /* 21 */;
import intl3 from "intl" /* 1114 */;
import _modDef2769 from "module_2769" /* 2769 */;
import PromoSheet2 from "PromoSheet" /* 11004 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/game_organizations/native/GameOrganizationLinkUnavailableActionSheet.tsx");

export default function GameOrganizationLinkUnavailableActionSheet(arg0) {
  let formatToPlainStringResult;
  let gameName;
  let intl;
  let status;
  ({ gameName, status } = arg0);
  const obj = { header: null, title: intl.string(intl3.t.R0RpRX), description: formatToPlainStringResult };
  const PromoSheet = PromoSheet2.PromoSheet;
  intl = intl3.intl;
  formatToPlainStringResult = undefined;
  const tmp = jsx;
  if ("link_unavailable" === status) {
    const intl2 = intl3.intl;
    const obj2 = { gameName };
    formatToPlainStringResult = intl2.formatToPlainString(_modDef2769.yoPvEj, obj2);
  }
  return tmp(PromoSheet, obj);
};
