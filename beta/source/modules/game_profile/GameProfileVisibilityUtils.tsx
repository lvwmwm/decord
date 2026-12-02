// Module ID: 14290
// Function ID: 14291
// Name: GameProfileVisibilityUtils
// Dependencies: [8804, 7234, 2]
// Exports: isGameDisplayable

// Module 14290 (GameProfileVisibilityUtils)
import useGameProfileObscured from "useGameProfileObscured" /* 7234 */;
import useShouldOpenGameProfileModal from "useShouldOpenGameProfileModal" /* 8804 */;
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
