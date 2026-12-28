// Module ID: 15305
// Function ID: 15306
// Name: UserProfileCosmeticSheetKeys
// Dependencies: [2]
// Exports: isCosmeticSheetWithProfilePreview

// Module 15305 (UserProfileCosmeticSheetKeys)
import size from "module_2" /* 2 */;

const items = ["EditAvatarDecorationActionSheetV2"];
const set = new Set(items);
const result = size.fileFinishedImporting("modules/user_settings/profiles/native/profile_editor_v2/UserProfileCosmeticSheetKeys.tsx");

export const AVATAR_DECORATION_SELECTION_SHEET_V2_KEY = "EditAvatarDecorationActionSheetV2";
export function isCosmeticSheetWithProfilePreview(key) {
  const hasItem = null != key && set.has(key);
  return hasItem;
}
