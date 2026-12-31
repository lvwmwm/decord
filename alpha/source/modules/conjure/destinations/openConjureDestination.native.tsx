// Module ID: 11030
// Function ID: 11031
// Name: openConjureDestination
// Dependencies: [502, 7994, 8979, 5978, 11031, 11042, 5835, 11051, 2128, 11072, 2]
// Exports: canOpenConjureOverlay, canPinConjureAppToRail, openConjureAppSettings, openConjureDestination, openConjurePatchNotesEditor, openOwnProfileWidgets

// Module 11030 (openConjureDestination)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import showUserProfileActionSheetDefault from "showUserProfileActionSheet" /* 5978 */;
import Constants from "Constants" /* 8979 */;
import openConjureDestinationShared from "openConjureDestinationShared" /* 11031 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import ConjurePinnedAppsStore from "ConjurePinnedAppsStore" /* 7994 */;
import size from "module_2" /* 2 */;

let tmp;
const pinConjureApp = tmp(11042);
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
  obj.openLazy(asyncRequire(11051, dependencyMap.paths), "ConjurePublishNotesSheet", editorProps);
}
export function openConjureAppSettings(projectId, guildId) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { projectId, guildId, initialTab: "app", isPreview: true };
  obj.openLazy(asyncRequire(11072, dependencyMap.paths), "ConjureSettingsSheet", obj2);
}
