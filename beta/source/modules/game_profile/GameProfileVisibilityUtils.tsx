// Module ID: 9513
// Function ID: 9514
// Name: GameProfileVisibilityUtils
// Dependencies: [9329, 6779, 2]
// Exports: isGameDisplayable

// Module 9513 (GameProfileVisibilityUtils)
import useGameProfileObscured from "useGameProfileObscured" /* 6779 */;
import useShouldOpenGameProfileModal from "useShouldOpenGameProfileModal" /* 9329 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/game_profile/GameProfileVisibilityUtils.tsx");

export function isGameDisplayable(item, nsfwAllowed) {
  let gameIsAcceptableResult = null != item;
  if (gameIsAcceptableResult) {
    const obj = useShouldOpenGameProfileModal;
    gameIsAcceptableResult = obj.gameIsAcceptable(item);
  }
  if (gameIsAcceptableResult) {
    const obj2 = useGameProfileObscured;
    gameIsAcceptableResult = !obj2.isGameProfileObscured(item, nsfwAllowed);
  }
  return gameIsAcceptableResult;
}
