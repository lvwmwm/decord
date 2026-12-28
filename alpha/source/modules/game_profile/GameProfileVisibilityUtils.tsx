// Module ID: 9785
// Function ID: 9786
// Name: GameProfileVisibilityUtils
// Dependencies: [9602, 7001, 2]
// Exports: isGameDisplayable

// Module 9785 (GameProfileVisibilityUtils)
import useGameProfileObscured from "useGameProfileObscured" /* 7001 */;
import useShouldOpenGameProfileModal from "useShouldOpenGameProfileModal" /* 9602 */;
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
