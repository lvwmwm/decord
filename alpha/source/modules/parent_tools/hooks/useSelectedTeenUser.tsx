// Module ID: 16835
// Function ID: 16836
// Name: useSelectedTeenUser
// Dependencies: [1389, 8287, 8284, 12510, 563, 2]
// Exports: useHasLoadedSettingsForTeen, useSelectedTeenUser, useShouldLoadSettingsForSelectedTeenUser, useTeenUserForId

// Module 16835 (useSelectedTeenUser)
import useIsParentExperienceDefault from "useIsParentExperience" /* 12510 */;
import UserStore from "UserStore" /* 1389 */;
import FamilyCenterControlledSettingsStore from "FamilyCenterControlledSettingsStore" /* 8287 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8284 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const result = size.fileFinishedImporting("modules/parent_tools/hooks/useSelectedTeenUser.tsx");

export function useSelectedTeenUser() {
  let closure_0;
  _require = useIsParentExperienceDefault();
  const items = [FamilyCenterStore, UserStore];
  const obj = require("useStateFromStores");
  return obj.useStateFromStores(items, () => {
    const tmp = closure_0;
    if (tmp) {
      const selectedTeenId = FamilyCenterStore.getSelectedTeenId();
      let user;
      if (null !== selectedTeenId) {
        user = UserStore.getUser(selectedTeenId);
      }
      return user;
    } else {
      return UserStore.getCurrentUser();
    }
  });
}
export function useTeenUserForId(gifterUserId) {
  _require = gifterUserId;
  const items = [UserStore];
  const obj = require("useStateFromStores");
  return obj.useStateFromStores(items, () => {
    const user = UserStore.getUser(gifterUserId);
    return null != user ? user : undefined;
  });
}
export function useShouldLoadSettingsForSelectedTeenUser() {
  const selectedTeenId = FamilyCenterStore.getSelectedTeenId();
  const items = [FamilyCenterControlledSettingsStore];
  const obj = selectedTeenId(563);
  const stateFromStoresObject = obj.useStateFromStoresObject(items, () => {
    const hasSettingsForUserResult = null != selectedTeenId && FamilyCenterControlledSettingsStore.hasSettingsForUser(tmp);
    return { hasLoadedSettings: hasSettingsForUserResult, isLoading: FamilyCenterControlledSettingsStore.isLoading };
  });
  const hasLoadedSettings = stateFromStoresObject.hasLoadedSettings;
  let tmp4 = null !== selectedTeenId;
  if (tmp4) {
    tmp4 = !hasLoadedSettings && !tmp3;
  }
  return tmp4;
}
export function useHasLoadedSettingsForTeen(id1) {
  _require = id1;
  const items = [FamilyCenterControlledSettingsStore];
  const obj = require("useStateFromStores");
  return obj.useStateFromStores(items, () => {
    const hasSettingsForUserResult = null != id1 && FamilyCenterControlledSettingsStore.hasSettingsForUser(tmp);
    return hasSettingsForUserResult;
  });
}
