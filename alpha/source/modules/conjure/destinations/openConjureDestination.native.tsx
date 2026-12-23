// Module ID: 11024
// Function ID: 11025
// Name: openConjureDestination
// Dependencies: [502, 8977, 5975, 11025, 5832, 11036, 2128, 11056, 2]
// Exports: canOpenConjureOverlay, canPinConjureAppToRail, openConjureAppSettings, openConjureDestination, openConjurePatchNotesEditor, openOwnProfileWidgets

// Module 11024 (openConjureDestination)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5832 */;
import showUserProfileActionSheetDefault from "showUserProfileActionSheet" /* 5975 */;
import Constants from "Constants" /* 8977 */;
import openConjureDestinationShared from "openConjureDestinationShared" /* 11025 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import size from "module_2" /* 2 */;

const UserProfileSections = Constants.UserProfileSections;
const result = size.fileFinishedImporting("modules/conjure/destinations/openConjureDestination.native.tsx");

export function canOpenConjureOverlay() {
  return false;
}
export function canPinConjureAppToRail() {
  return false;
}
export function openOwnProfileWidgets() {
  const obj = { userId: AuthenticationStore.getId(), initialSection: UserProfileSections.WIDGETS };
  const tmp = showUserProfileActionSheetDefault;
  tmp(obj);
}
export function openConjureDestination(destination, transitionToGuildFirst) {
  const obj = openConjureDestinationShared;
  if (!obj.openSharedConjureDestination(destination, transitionToGuildFirst)) {
    if ("profile_widget" === destination.type) {
      const guildId = destination.guildId;
      const obj2 = { userId: AuthenticationStore.getId(), initialSection: UserProfileSections.WIDGETS };
      const tmp3 = showUserProfileActionSheetDefault;
      tmp3(obj2);
    }
  }
}
export function openConjurePatchNotesEditor(editorProps) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11036, dependencyMap.paths), "ConjurePublishNotesSheet", editorProps);
}
export function openConjureAppSettings(projectId, guildId) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { projectId, guildId, initialTab: "app", isPreview: true };
  obj.openLazy(asyncRequire(11056, dependencyMap.paths), "ConjureSettingsSheet", obj2);
}
