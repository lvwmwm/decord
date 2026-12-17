// Module ID: 9677
// Function ID: 9678
// Name: GameProfileVisibilityUtils
// Dependencies: [9494, 6921, 2]
// Exports: isGameDisplayable

// Module 9677 (GameProfileVisibilityUtils)
import useGameProfileObscured from "useGameProfileObscured" /* 6921 */;
import useShouldOpenGameProfileModal from "useShouldOpenGameProfileModal" /* 9494 */;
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
