// Module ID: 16550
// Function ID: 16551
// Name: useProfileEditorBadges
// Dependencies: [19, 8901, 8885, 16551, 504, 8906, 15911, 2]
// Exports: default

// Module 16550 (useProfileEditorBadges)
import BadgeDirectoryActionCreators from "BadgeDirectoryActionCreators" /* 8906 */;
import PendingBadgeSettings from "PendingBadgeSettings" /* 15911 */;
import react from "react" /* 19 */;
import BadgeDirectoryStore from "BadgeDirectoryStore" /* 8901 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, importDefault;

let result = size.fileFinishedImporting("modules/badges/useProfileEditorBadges.tsx");

export default function useProfileEditorBadges(arg0, arg1) {
  let closure_0;
  let closure_1;
  let items5;
  let items6;
  let pendingBadgeDisplayOrder;
  let someResult;
  let stateFromStores;
  _require = arg0;
  const tmp = require("useBadges")(arg1);
  importDefault = tmp;
  let tmp2 = require("usePendingBadgeSettings")();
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
  const items4 = [arg0];
  const effect = pendingBadgeHiddenBadges.useEffect(() => {
    const tmp2 = BadgeDirectoryStore.hasCatalogFor(closure_0) && !BadgeDirectoryStore.isCatalogStaleFor(closure_0);
    if (!tmp2) {
      const obj2 = BadgeDirectoryActionCreators;
      const badgeDirectory = obj2.fetchBadgeDirectory(tmp, { isAutomatic: true });
    }
  }, items4);
  const obj3 = {
    pendingBadges: pendingBadgeHiddenBadges.useMemo(() => {
      const obj = PendingBadgeSettings;
      const obj2 = { pendingBadgeDisplayOrder, pendingBadgeHiddenBadges };
      return obj.getPendingProfileBadges(closure_1, stateFromStoresArray, obj2);
    }, items5),
    pendingCatalogBadges: pendingBadgeHiddenBadges.useMemo(() => {
      let found = null;
      if (stateFromStores) {
        const obj2 = { pendingBadgeDisplayOrder, pendingBadgeHiddenBadges };
        const obj = PendingBadgeSettings;
        const result = obj.applyPendingBadgeSettings(stateFromStoresArray, obj2);
        found = result.filter((owned) => owned.owned && !owned.hidden);
      }
      return found;
    }, items6),
    ownsAnyBadge: someResult
  };
  items5 = [tmp, stateFromStoresArray, pendingBadgeDisplayOrder, pendingBadgeHiddenBadges];
  items6 = [stateFromStores, stateFromStoresArray, pendingBadgeDisplayOrder, pendingBadgeHiddenBadges];
  someResult = !stateFromStores;
  if (stateFromStores) {
    someResult = stateFromStoresArray.some((owned) => owned.owned);
  }
  return obj3;
};
