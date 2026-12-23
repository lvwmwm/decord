// Module ID: 8890
// Function ID: 8891
// Name: avatar_decorations/AvatarDecorationUtils
// Dependencies: [1420, 1189, 5832, 8891, 2128, 15285, 2]
// Exports: getDecorationCutoutForAvatarCutout, getDecorationSizeForAvatarSize, openAvatarDecorationActionSheet

// Module 8890 (avatar_decorations/AvatarDecorationUtils)
import native from "native" /* 1189 */;
import AvatarDecorationConstants from "AvatarDecorationConstants" /* 1420 */;
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5832 */;
import size from "module_2" /* 2 */;

let closure_3 = AvatarDecorationConstants.DECORATION_TO_AVATAR_RATIO;
let result = size.fileFinishedImporting("modules/collectibles/avatar_decorations/native/AvatarDecorationUtils.tsx");

export function getDecorationSizeForAvatarSize(NORMAL) {
  let result;
  if (typeof NORMAL !== "number") {
    result = native.AVATAR_SIZE_MAP[NORMAL] * closure_3;
  } else {
    result = NORMAL * closure_3;
  }
  return result;
}
export function getDecorationCutoutForAvatarCutout(cutout, arg1) {
  let inset;
  let mapped;
  let closure_0 = arg1;
  let tmp = cutout;
  if (null != cutout) {
    let obj = { direction: null, radius: null, inset: inset + arg1, imageType: native.CutoutType.RECTANGULAR, nativeCutouts: mapped };
    ({ direction: obj.direction, radius: obj.radius, inset } = cutout);
    if (inset == null) {
      inset = 0;
    }
    const nativeCutouts = cutout.nativeCutouts;
    mapped = undefined;
    if (nativeCutouts != null) {
      mapped = nativeCutouts.map((item) => {
        const obj = { x: item.x + closure_0, y: item.y + closure_0 };
        const merged = Object.assign(item);
        return obj;
      });
    }
    tmp = obj;
  }
  return tmp;
}
export function openAvatarDecorationActionSheet(currentAvatarDecoration) {
  let analyticsLocations;
  let guildId;
  let isTryItOut;
  let isUserProfileEditingRefresh;
  let user;
  ({ user, guildId, isTryItOut, analyticsLocations, isUserProfileEditingRefresh } = currentAvatarDecoration);
  currentAvatarDecoration = currentAvatarDecoration.currentAvatarDecoration;
  if (isUserProfileEditingRefresh === undefined) {
    isUserProfileEditingRefresh = false;
  }
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  if (isUserProfileEditingRefresh) {
    if (!isTryItOut) {
      const obj2 = { user, guildId, analyticsLocations };
      const tmpResult = ActionSheetActionCreatorsDefault;
      tmpResult.openLazy(asyncRequire(8891, dependencyMap.paths), "Edit Avatar Decoration", obj2);
    }
  }
  const tmpResult2 = ActionSheetActionCreatorsDefault;
  tmpResult2.openLazy(asyncRequire(15285, dependencyMap.paths), "Edit Avatar Decoration", { user, guildId, currentAvatarDecoration, isTryItOut, analyticsLocations });
}
