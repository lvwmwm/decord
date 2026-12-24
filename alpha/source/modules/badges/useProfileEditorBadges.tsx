// Module ID: 17024
// Function ID: 17025
// Name: useProfileEditorBadges
// Dependencies: [19, 9097, 9082, 17025, 504, 17026, 16397, 2]
// Exports: default

// Module 17024 (useProfileEditorBadges)
import PendingBadgeSettings from "PendingBadgeSettings" /* 16397 */;
import react from "react" /* 19 */;
import BadgeDirectoryStore from "BadgeDirectoryStore" /* 9097 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, importDefault;

let result = size.fileFinishedImporting("modules/badges/useProfileEditorBadges.tsx");

export default function useProfileEditorBadges(arg0, arg1) {
  let closure_0;
  let closure_1;
  let items4;
  let items5;
  let pendingBadgeDisplayOrder;
  let someResult;
  let stateFromStores;
  _require = arg0;
  const tmp = require("useBadges")(arg1);
  importDefault = tmp;
  const tmp2 = require("usePendingBadgeSettings")();
  pendingBadgeDisplayOrder = tmp2.pendingBadgeDisplayOrder;
  const pendingBadgeHiddenBadges = tmp2.pendingBadgeHiddenBadges;
  let obj = require("get initialized");
  const items = [stateFromStores];
  const items1 = [arg0];
  stateFromStores = obj.useStateFromStores(items, () => BadgeDirectoryStore.hasCatalogFor(closure_0), items1);
  let obj2 = require("get initialized");
  const items2 = [stateFromStores];
  const items3 = [arg0];
  const stateFromStoresArray = obj2.useStateFromStoresArray(items2, () => BadgeDirectoryStore.getBadges(closure_0), items3);
  require("useFreshBadgeCatalog")(arg0);
  const obj3 = {
    pendingBadges: pendingBadgeHiddenBadges.useMemo(() => {
      const obj = PendingBadgeSettings;
      const obj2 = { pendingBadgeDisplayOrder, pendingBadgeHiddenBadges };
      return obj.getPendingProfileBadges(closure_1, stateFromStoresArray, obj2);
    }, items4),
    pendingCatalogBadges: pendingBadgeHiddenBadges.useMemo(() => {
      let found = null;
      if (stateFromStores) {
        const obj2 = { pendingBadgeDisplayOrder, pendingBadgeHiddenBadges };
        const obj = PendingBadgeSettings;
        const result = obj.applyPendingBadgeSettings(stateFromStoresArray, obj2);
        found = result.filter((owned) => owned.owned && !owned.hidden);
      }
      return found;
    }, items5),
    ownsAnyBadge: someResult
  };
  items4 = [tmp, stateFromStoresArray, pendingBadgeDisplayOrder, pendingBadgeHiddenBadges];
  items5 = [stateFromStores, stateFromStoresArray, pendingBadgeDisplayOrder, pendingBadgeHiddenBadges];
  someResult = !stateFromStores;
  if (stateFromStores) {
    someResult = stateFromStoresArray.some((owned) => owned.owned);
  }
  return obj3;
};
