// Module ID: 9783
// Function ID: 9784
// Name: GameProfileVisibilityUtils
// Dependencies: [9600, 7002, 2]
// Exports: isGameDisplayable

// Module 9783 (GameProfileVisibilityUtils)
import useGameProfileObscured from "useGameProfileObscured" /* 7002 */;
import useShouldOpenGameProfileModal from "useShouldOpenGameProfileModal" /* 9600 */;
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
