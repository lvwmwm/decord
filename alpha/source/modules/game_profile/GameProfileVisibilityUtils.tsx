// Module ID: 9477
// Function ID: 9478
// Name: GameProfileVisibilityUtils
// Dependencies: [9292, 6739, 2]
// Exports: isGameDisplayable

// Module 9477 (GameProfileVisibilityUtils)
import useGameProfileObscured from "useGameProfileObscured" /* 6739 */;
import useShouldOpenGameProfileModal from "useShouldOpenGameProfileModal" /* 9292 */;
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
