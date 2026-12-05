// Module ID: 12034
// Function ID: 12035
// Name: handleMessagesTapGameMention
// Dependencies: [9359, 9364, 2]
// Exports: handleMessagesTapGameMention

// Module 12034 (handleMessagesTapGameMention)
import GameProfileActionCreatorsDefault from "GameProfileActionCreators" /* 9359 */;
import GameProfileAnalyticUtils from "GameProfileAnalyticUtils" /* 9364 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/handlers/handleMessagesTapGameMention.tsx");

export function handleMessagesTapGameMention(gameId) {
  gameId = gameId.gameId;
  const obj = GameProfileActionCreatorsDefault;
  const obj2 = { gameId, gameProfileModalChecks: { shouldOpenGameProfile: true, gameId }, source: GameProfileAnalyticUtils.GameProfileSources.GameMention };
  obj.openGameProfileModal(obj2);
}
