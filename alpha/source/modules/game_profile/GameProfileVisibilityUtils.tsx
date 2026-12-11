// Module ID: 9583
// Function ID: 9584
// Name: GameProfileVisibilityUtils
// Dependencies: [9400, 6835, 2]
// Exports: isGameDisplayable

// Module 9583 (GameProfileVisibilityUtils)
import useGameProfileObscured from "useGameProfileObscured" /* 6835 */;
import useShouldOpenGameProfileModal from "useShouldOpenGameProfileModal" /* 9400 */;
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
