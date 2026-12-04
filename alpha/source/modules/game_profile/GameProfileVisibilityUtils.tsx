// Module ID: 9540
// Function ID: 9541
// Name: GameProfileVisibilityUtils
// Dependencies: [9355, 6803, 2]
// Exports: isGameDisplayable

// Module 9540 (GameProfileVisibilityUtils)
import useGameProfileObscured from "useGameProfileObscured" /* 6803 */;
import useShouldOpenGameProfileModal from "useShouldOpenGameProfileModal" /* 9355 */;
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
