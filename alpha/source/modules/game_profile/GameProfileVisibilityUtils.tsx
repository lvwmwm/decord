// Module ID: 9779
// Function ID: 9780
// Name: GameProfileVisibilityUtils
// Dependencies: [9596, 6999, 2]
// Exports: isGameDisplayable

// Module 9779 (GameProfileVisibilityUtils)
import useGameProfileObscured from "useGameProfileObscured" /* 6999 */;
import useShouldOpenGameProfileModal from "useShouldOpenGameProfileModal" /* 9596 */;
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
