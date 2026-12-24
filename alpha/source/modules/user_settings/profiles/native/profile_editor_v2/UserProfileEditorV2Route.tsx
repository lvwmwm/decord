// Module ID: 17035
// Function ID: 17036
// Name: UserProfileEditorV2Route
// Dependencies: [8981, 2]
// Exports: getAvailableContentTabs, getProfileSectionForRoute, getUserProfileEditorNavModel

// Module 17035 (UserProfileEditorV2Route)
import Constants from "Constants" /* 8981 */;
import size from "module_2" /* 2 */;

const UserProfileSections = Constants.UserProfileSections;
const result = size.fileFinishedImporting("modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditorV2Route.tsx");

export function getAvailableContentTabs(isGuildProfile) {
  const items = [UserProfileSections.MAIN];
  if (!isGuildProfile.isGuildProfile) {
    if (isGuildProfile.isWidgetEditingEnabled) {
      items.push(UserProfileSections.WIDGETS);
    }
    items.push(UserProfileSections.WISHLIST);
  }
  return items;
}
export function getUserProfileEditorNavModel(isGuildProfile) {
  isGuildProfile = isGuildProfile.isGuildProfile;
  let tmp = isGuildProfile;
  const canUsePremiumProfileCustomization = isGuildProfile.canUsePremiumProfileCustomization;
  if (isGuildProfile) {
    tmp = !isGuildProfile.canUseGuildStyles;
  }
  const items = [];
  if (!tmp) {
    items.push("styles", "content");
  }
  const items1 = [];
  if (!isGuildProfile) {
    items1.push("preview");
    if (!canUsePremiumProfileCustomization) {
      items1.push("tryNitro");
    }
  }
  return { sections: items, actions: items1, isVisible: items.length > 0 || items1.length > 0 };
}
export function getProfileSectionForRoute(route) {
  let MAIN;
  if ("content" === route.section) {
    MAIN = route.tab;
  } else {
    MAIN = UserProfileSections.MAIN;
  }
  return MAIN;
}
