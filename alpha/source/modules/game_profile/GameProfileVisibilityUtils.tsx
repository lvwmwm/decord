// Module ID: 9665
// Function ID: 9666
// Name: GameProfileVisibilityUtils
// Dependencies: [9482, 6906, 2]
// Exports: isGameDisplayable

// Module 9665 (GameProfileVisibilityUtils)
import useGameProfileObscured from "useGameProfileObscured" /* 6906 */;
import useShouldOpenGameProfileModal from "useShouldOpenGameProfileModal" /* 9482 */;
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
