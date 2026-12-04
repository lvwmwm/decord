// Module ID: 9358
// Function ID: 9359
// Name: GameProfileActionCreators
// Dependencies: [38, 5645, 9359, 2124, 572, 2]

// Module 9358 (GameProfileActionCreators)
import _modDef38 from "module_38" /* 38 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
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
    const tmp4 = asyncRequire(9359, dependencyMap.paths);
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
    const tmp2 = asyncRequire(9359, dependencyMap.paths);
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
