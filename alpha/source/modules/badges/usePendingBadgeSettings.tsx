// Module ID: 17013
// Function ID: 17014
// Name: usePendingBadgeSettings
// Dependencies: [8897, 504, 2]
// Exports: default

// Module 17013 (usePendingBadgeSettings)
import get_initialized from "get initialized" /* 504 */;
import UserProfileSettingsStore from "UserProfileSettingsStore" /* 8897 */;
import size from "module_2" /* 2 */;

let pendingChanges;

const result = size.fileFinishedImporting("modules/badges/usePendingBadgeSettings.tsx");

export default function usePendingBadgeSettings() {
  const items = [UserProfileSettingsStore];
  const obj = get_initialized;
  return obj.useStateFromStoresObject(items, () => {
    pendingChanges = pendingChanges.getPendingChanges();
    return { pendingBadgeDisplayOrder: pendingChanges.pendingBadgeDisplayOrder, pendingBadgeHiddenBadges: pendingChanges.pendingBadgeHiddenBadges };
  }, []);
};
