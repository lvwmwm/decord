// Module ID: 16618
// Function ID: 16619
// Name: useOpenChangeAvatarActionSheet
// Dependencies: [19, 5156, 2180, 8715, 504, 16582, 5671, 16583, 2125, 16575, 16575, 8713, 8722, 2]
// Exports: default

// Module 16618 (useOpenChangeAvatarActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import react from "react" /* 19 */;
import GuildMemberStore from "GuildMemberStore" /* 5156 */;
import size from "module_2" /* 2 */;

let tmp3;
const ProfileCustomizationUtils = tmp3(8722);
let result = size.fileFinishedImporting("modules/user_profile/hooks/native/useOpenChangeAvatarActionSheet.tsx");

export default function useOpenChangeAvatarActionSheet(user) {
  let pendingAvatarDecoration;
  let setPendingAvatar;
  user = user.user;
  const guildId = user.guildId;
  const analyticsLocations = user.analyticsLocations;
  const isTryItOut = user.isTryItOut;
  setPendingAvatar = undefined;
  let avatar;
  let avatarDecoration;
  let handleUploadAvatarSelect;
  const tmp = guildId;
  let tmp2 = analyticsLocations;
  let obj = guildId(analyticsLocations[2]);
  let tmp4 = !obj.canUseAnimatedAvatar(user) && !isTryItOut;
  const showAnimatedAvatarUpsell = tmp4;
  obj.canUseAnimatedAvatar(user);
  const tmp5 = tmp(tmp2[3])({ isTryItOut, analyticsLocations, guildId });
  const pendingAvatar = tmp5.pendingAvatar;
  ({ pendingAvatarDecoration, setPendingAvatar } = tmp5);
  let obj2 = user(tmp2[4]);
  const items = [showAnimatedAvatarUpsell];
  const items1 = [guildId, user.id];
  const stateFromStores = obj2.useStateFromStores(items, () => {
    let member = null;
    if (null != guildId) {
      member = GuildMemberStore.getMember(tmp, user.id);
    }
    return member;
  }, items1);
  if (null != guildId) {
    let avatar1;
    if (stateFromStores != null) {
      avatar1 = stateFromStores.avatar;
    }
    avatar = avatar1;
  } else {
    avatar = user.avatar;
  }
  if (null != guildId) {
    let avatarDecoration1;
    if (stateFromStores != null) {
      avatarDecoration1 = stateFromStores.avatarDecoration;
    }
    avatarDecoration = avatarDecoration1;
  } else {
    avatarDecoration = user.avatarDecoration;
  }
  if (undefined !== pendingAvatarDecoration) {
    avatarDecoration = pendingAvatarDecoration;
  }
  const tmp9 = tmp(tmp2[5])({ isTryItOut, analyticsLocations, guildId });
  handleUploadAvatarSelect = tmp9;
  const items2 = [user, guildId, analyticsLocations, pendingAvatar, avatar, setPendingAvatar, tmp9, tmp4, avatarDecoration, isTryItOut];
  return isTryItOut.useCallback(() => {
    let currentAvatarDecoration;
    let editAvatarDecoration;
    let tmp3Result;
    const tmp2 = ActionSheetActionCreatorsDefault;
    let openLazy = tmp2.openLazy;
    let tmp3 = require;
    let obj = {
      showAnimatedAvatarUpsell,
      handleRemoveAvatarSelect: function removeAvatar() {
        const obj = guildId(analyticsLocations[6]);
        obj.hideActionSheet();
        setPendingAvatar(null);
      },
      handleUploadAvatarSelect,
      handleUploadGIFAvatarSelect: function uploadAvatarGIF() {
        let GIFSelectionContext;
        const obj = guildId(analyticsLocations[6]);
        obj.hideActionSheet();
        const openLazy = guildId(analyticsLocations[6]).openLazy;
        const obj2 = { profileAssetType: user(analyticsLocations[10]).ProfileAssetType.AVATAR, selectionContext: isTryItOut ? GIFSelectionContext.PROFILE_TRY_IT_OUT : GIFSelectionContext.PROFILE_EDIT, guildId };
        guildId(analyticsLocations[6]);
        const tmp3 = user(analyticsLocations[8])(analyticsLocations[9], analyticsLocations.paths);
        GIFSelectionContext = user(analyticsLocations[10]).GIFSelectionContext;
        openLazy(tmp3, "Select GIF Avatar", obj2);
      },
      handleEditAvatarDecorationSelect: editAvatarDecoration,
      showRemoveAvatar: tmp3Result.showRemoveAvatar(pendingAvatar, avatar),
      guildId,
      analyticsLocations
    };
    editAvatarDecoration = undefined;
    const tmp4 = asyncRequire(16583, dependencyMap.paths);
    if (!isTryItOut) {
      editAvatarDecoration = function editAvatarDecoration() {
        const obj = user(analyticsLocations[11]);
        const obj2 = { user, guildId, currentAvatarDecoration, analyticsLocations };
        const result = obj.openAvatarDecorationActionSheet(obj2);
      };
    }
    tmp3Result = ProfileCustomizationUtils;
    openLazy(tmp4, "Change Avatar", obj);
  }, items2);
};
