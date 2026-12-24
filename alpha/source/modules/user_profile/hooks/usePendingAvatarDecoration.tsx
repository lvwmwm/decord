// Module ID: 8900
// Function ID: 8901
// Name: usePendingAvatarDecoration
// Dependencies: [19, 5311, 8901, 504, 8904, 2]
// Exports: default

// Module 8900 (usePendingAvatarDecoration)
import UserProfileSettingsActionCreators from "UserProfileSettingsActionCreators" /* 8904 */;
import react from "react" /* 19 */;
import GuildMemberStore from "GuildMemberStore" /* 5311 */;
import UserProfileSettingsStore from "UserProfileSettingsStore" /* 8901 */;
import size from "module_2" /* 2 */;

let c2;
let c3;
({ useCallback: c2, useRef: c3 } = react);
const result = size.fileFinishedImporting("modules/user_profile/hooks/usePendingAvatarDecoration.tsx");

export default function usePendingAvatarDecoration(user) {
  let selectedSkuId;
  user = user.user;
  const guildId = user.guildId;
  let ref;
  let obj = user(guildId[3]);
  const items = [UserProfileSettingsStore];
  const stateFromStores = obj.useStateFromStores(items, () => UserProfileSettingsStore.getPendingChanges(guildId).pendingAvatarDecoration);
  let obj2 = user(guildId[3]);
  const items1 = [GuildMemberStore];
  const stateFromStores1 = obj2.useStateFromStores(items1, () => {
    let member = null;
    if (null != guildId) {
      member = GuildMemberStore.getMember(tmp, user.id);
    }
    return member;
  });
  if (null != guildId) {
    let skuId1;
    if (stateFromStores1 != null) {
      const avatarDecoration2 = stateFromStores1.avatarDecoration;
      if (avatarDecoration2 != null) {
        skuId1 = avatarDecoration2.skuId;
      }
    }
    selectedSkuId = skuId1;
  } else {
    const avatarDecoration = user.avatarDecoration;
    if (avatarDecoration != null) {
      selectedSkuId = avatarDecoration.skuId;
    }
  }
  ref = closure_3(null);
  const items2 = [guildId];
  const items3 = [guildId];
  const selectAvatarDecoration = ref((avatarDecoration) => {
    let pendingAvatarDecoration;
    if (null != ref.current) {
      pendingAvatarDecoration = tmp.current.initialValue;
    } else {
      pendingAvatarDecoration = UserProfileSettingsStore.getPendingChanges(guildId).pendingAvatarDecoration;
    }
    const obj = UserProfileSettingsActionCreators;
    const obj2 = { guildId, avatarDecoration };
    obj.setPendingChanges(obj2);
    ref.current = { initialValue: pendingAvatarDecoration, lastSelection: UserProfileSettingsStore.getPendingChanges(guildId).pendingAvatarDecoration };
    ({ initialValue: pendingAvatarDecoration, lastSelection: UserProfileSettingsStore.getPendingChanges(guildId).pendingAvatarDecoration });
  }, items2);
  const items4 = [guildId];
  const revertSelection = ref(() => {
    const current = ref.current;
    ref.current = null;
    if (null != current) {
      const lastSelection = current.lastSelection;
      const initialValue = current.initialValue;
      const pendingAvatarDecoration = UserProfileSettingsStore.getPendingChanges(guildId).pendingAvatarDecoration;
      const tmp7 = guildId;
      if (undefined !== pendingAvatarDecoration) {
        let tmp3;
        if (undefined !== lastSelection) {
          let skuId;
          if (pendingAvatarDecoration != null) {
            skuId = pendingAvatarDecoration.skuId;
          }
          let skuId1;
          if (lastSelection != null) {
            skuId1 = lastSelection.skuId;
          }
          tmp3 = skuId === skuId1;
        }
        if (tmp3) {
          const obj2 = { guildId: tmp7, avatarDecoration: initialValue };
          const obj = UserProfileSettingsActionCreators;
          obj.setPendingChanges(obj2);
        }
      }
      tmp3 = pendingAvatarDecoration === lastSelection;
    }
  }, items3);
  const applySelection = ref((avatarDecoration) => {
    ref.current = null;
    if (null != avatarDecoration) {
      const obj2 = { guildId, avatarDecoration };
      const obj = UserProfileSettingsActionCreators;
      obj.setPendingChanges(obj2);
    }
  }, items4);
  if (undefined !== stateFromStores) {
    let skuId2;
    if (stateFromStores != null) {
      skuId2 = stateFromStores.skuId;
    }
    selectedSkuId = skuId2;
  }
  return { selectedSkuId, selectAvatarDecoration, applySelection, revertSelection };
};
