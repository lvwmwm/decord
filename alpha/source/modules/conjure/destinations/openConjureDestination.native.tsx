// Module ID: 11032
// Function ID: 11033
// Name: openConjureDestination
// Dependencies: [502, 7995, 8980, 5978, 11033, 11044, 5835, 11053, 2128, 11074, 2]
// Exports: canOpenConjureOverlay, canPinConjureAppToRail, openConjureAppSettings, openConjureDestination, openConjurePatchNotesEditor, openOwnProfileWidgets

// Module 11032 (openConjureDestination)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import showUserProfileActionSheetDefault from "showUserProfileActionSheet" /* 5978 */;
import Constants from "Constants" /* 8980 */;
import openConjureDestinationShared from "openConjureDestinationShared" /* 11033 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import ConjurePinnedAppsStore from "ConjurePinnedAppsStore" /* 7995 */;
import size from "module_2" /* 2 */;

let tmp;
const pinConjureApp = tmp(11044);
const UserProfileSections = Constants.UserProfileSections;
let result = size.fileFinishedImporting("modules/conjure/destinations/openConjureDestination.native.tsx");

export function canOpenConjureOverlay() {
  return false;
}
export function canPinConjureAppToRail() {
  return true;
}
export function openOwnProfileWidgets() {
  const obj = { userId: AuthenticationStore.getId(), initialSection: UserProfileSections.WIDGETS };
  const tmp = showUserProfileActionSheetDefault;
  tmp(obj);
}
export function openConjureDestination(destination, transitionToGuildFirst) {
  const obj = openConjureDestinationShared;
  if (!obj.openSharedConjureDestination(destination, transitionToGuildFirst)) {
    if ("profile_widget" !== destination.type) {
      if ("rail_pin" === destination.type) {
        const isPinnedResult = ConjurePinnedAppsStore.isPinned(destination.projectId);
        const tmpResult = pinConjureApp;
        if (isPinnedResult) {
          const result = tmpResult.openConjurePinnedAppNative(destination.projectId);
        } else {
          tmpResult.pinConjureApp(destination.projectId, destination.projectName);
        }
      }
    } else {
      const guildId = destination.guildId;
      const obj2 = { userId: AuthenticationStore.getId(), initialSection: UserProfileSections.WIDGETS };
      const tmp4 = showUserProfileActionSheetDefault;
      tmp4(obj2);
    }
  }
}
export function openConjurePatchNotesEditor(editorProps) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11053, dependencyMap.paths), "ConjurePublishNotesSheet", editorProps);
}
export function openConjureAppSettings(projectId, guildId) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { projectId, guildId, initialTab: "app", isPreview: true };
  obj.openLazy(asyncRequire(11074, dependencyMap.paths), "ConjureSettingsSheet", obj2);
}
