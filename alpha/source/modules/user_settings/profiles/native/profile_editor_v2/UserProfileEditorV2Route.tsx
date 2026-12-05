// Module ID: 16337
// Function ID: 16338
// Name: UserProfileEditorV2Route
// Dependencies: [8742, 2]
// Exports: getAvailableContentTabs, getProfileSectionForRoute

// Module 16337 (UserProfileEditorV2Route)
import Constants from "Constants" /* 8742 */;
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
