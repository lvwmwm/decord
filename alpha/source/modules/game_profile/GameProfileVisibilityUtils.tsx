// Module ID: 9588
// Function ID: 9589
// Name: GameProfileVisibilityUtils
// Dependencies: [9405, 6836, 2]
// Exports: isGameDisplayable

// Module 9588 (GameProfileVisibilityUtils)
import useGameProfileObscured from "useGameProfileObscured" /* 6836 */;
import useShouldOpenGameProfileModal from "useShouldOpenGameProfileModal" /* 9405 */;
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
