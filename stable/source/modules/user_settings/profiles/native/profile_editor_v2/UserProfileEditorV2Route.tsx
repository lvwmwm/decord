// Module ID: 16459
// Function ID: 16460
// Name: UserProfileEditorV2Route
// Dependencies: [8716, 2]
// Exports: getAvailableContentTabs, getProfileSectionForRoute

// Module 16459 (UserProfileEditorV2Route)
import Constants from "Constants" /* 8716 */;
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
export function getProfileSectionForRoute(route) {
  let MAIN;
  if ("content" === route.section) {
    MAIN = route.tab;
  } else {
    MAIN = UserProfileSections.MAIN;
  }
  return MAIN;
}
