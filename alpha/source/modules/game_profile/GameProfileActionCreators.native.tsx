// Module ID: 9403
// Function ID: 9404
// Name: GameProfileActionCreators
// Dependencies: [38, 5671, 9404, 2125, 572, 2]

// Module 9403 (GameProfileActionCreators)
import _modDef38 from "module_38" /* 38 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import size from "module_2" /* 2 */;

let obj = {
  openGameProfileModal(arg0) {
    let gameId;
    let gameProfileModalChecks;
    let hideClaim;
    let hideLinks;
    let presentation;
    let source;
    let sourceUserId;
    let stackingBehavior;
    ({ presentation, gameId, gameProfileModalChecks, stackingBehavior } = arg0);
    ({ source, sourceUserId } = arg0);
    _modDef38(gameProfileModalChecks.shouldOpenGameProfile, "Passed a false value for [gameProfileModalChecks]. Are you using the useShouldOpenGameProfile hook correctly?");
    _modDef38(gameProfileModalChecks.gameId === gameId, "Passed an unexpected [gameId]. Are you passing a different one than you passed to useShouldOpenGameProfileModal?");
    const openLazy = ActionSheetActionCreatorsDefault.openLazy;
    ActionSheetActionCreatorsDefault;
    const tmp4 = asyncRequire(9404, dependencyMap.paths);
    const combined = "game-profile-" + gameId;
    const obj = { gameId, source, sourceUserId, hideClaim, hideLinks };
    hideClaim = undefined;
    if (presentation != null) {
      hideClaim = presentation.hideClaim;
    }
    hideLinks = undefined;
    if (presentation != null) {
      hideLinks = presentation.hideLinks;
    }
    openLazy(tmp4, combined, obj, stackingBehavior);
  },
  returnToGameProfile(gameId) {
    let initialScrollOffset;
    let initialTab;
    let source;
    gameId = gameId.gameId;
    ({ source, initialScrollOffset, initialTab } = gameId);
    const openLazy = ActionSheetActionCreatorsDefault.openLazy;
    ActionSheetActionCreatorsDefault;
    const tmp2 = asyncRequire(9404, dependencyMap.paths);
    openLazy(tmp2, "game-profile-" + gameId, { gameId, source, initialScrollOffset, initialTab });
  },
  setGameProfilePendingReturn(arg0) {
    let channelId;
    let gameId;
    let initialScrollOffset;
    let source;
    let tab;
    ({ gameId, channelId, initialScrollOffset, tab, source } = arg0);
    const obj = DispatcherDefault;
    obj.dispatch({ type: "GAME_PROFILE_SET_PENDING_RETURN", gameId, channelId, initialScrollOffset, tab, source });
  },
  clearGameProfilePendingReturn(gameId) {
    const obj = DispatcherDefault;
    const obj2 = { type: "GAME_PROFILE_CLEAR_PENDING_RETURN", gameId };
    obj.dispatch(obj2);
  }
};
const result = size.fileFinishedImporting("modules/game_profile/GameProfileActionCreators.native.tsx");

export default obj;
