// Module ID: 10938
// Function ID: 10939
// Name: openConjureDestination
// Dependencies: [502, 8891, 5907, 10939, 5764, 10943, 2127, 2]
// Exports: canOpenConjureOverlay, canPinConjureAppToRail, openConjureDestination, openConjurePatchNotesEditor, openOwnProfileWidgets

// Module 10938 (openConjureDestination)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5764 */;
import showUserProfileActionSheetDefault from "showUserProfileActionSheet" /* 5907 */;
import Constants from "Constants" /* 8891 */;
import openConjureDestinationShared from "openConjureDestinationShared" /* 10939 */;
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
  obj.openLazy(asyncRequire(10943, dependencyMap.paths), "ConjurePublishNotesSheet", editorProps);
}
