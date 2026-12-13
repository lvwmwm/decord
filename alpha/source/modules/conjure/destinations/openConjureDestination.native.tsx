// Module ID: 10873
// Function ID: 10874
// Name: openConjureDestination
// Dependencies: [502, 8790, 5813, 10874, 5671, 10878, 2125, 2]
// Exports: canOpenConjureOverlay, canPinConjureAppToRail, openConjureDestination, openConjurePatchNotesEditor, openOwnProfileWidgets

// Module 10873 (openConjureDestination)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import showUserProfileActionSheetDefault from "showUserProfileActionSheet" /* 5813 */;
import Constants from "Constants" /* 8790 */;
import openConjureDestinationShared from "openConjureDestinationShared" /* 10874 */;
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
  obj.openLazy(asyncRequire(10878, dependencyMap.paths), "ConjurePublishNotesSheet", editorProps);
}
