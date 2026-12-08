// Module ID: 9521
// Function ID: 9522
// Name: GameProfileVisibilityUtils
// Dependencies: [9337, 6782, 2]
// Exports: isGameDisplayable

// Module 9521 (GameProfileVisibilityUtils)
import useGameProfileObscured from "useGameProfileObscured" /* 6782 */;
import useShouldOpenGameProfileModal from "useShouldOpenGameProfileModal" /* 9337 */;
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
