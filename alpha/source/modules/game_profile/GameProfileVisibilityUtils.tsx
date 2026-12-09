// Module ID: 9537
// Function ID: 9538
// Name: GameProfileVisibilityUtils
// Dependencies: [9353, 6796, 2]
// Exports: isGameDisplayable

// Module 9537 (GameProfileVisibilityUtils)
import useGameProfileObscured from "useGameProfileObscured" /* 6796 */;
import useShouldOpenGameProfileModal from "useShouldOpenGameProfileModal" /* 9353 */;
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
