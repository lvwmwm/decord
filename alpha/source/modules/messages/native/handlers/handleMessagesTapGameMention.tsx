// Module ID: 12808
// Function ID: 12809
// Name: handleMessagesTapGameMention
// Dependencies: [9603, 9608, 2]
// Exports: handleMessagesTapGameMention

// Module 12808 (handleMessagesTapGameMention)
import GameProfileActionCreatorsDefault from "GameProfileActionCreators" /* 9603 */;
import GameProfileAnalyticUtils from "GameProfileAnalyticUtils" /* 9608 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/handlers/handleMessagesTapGameMention.tsx");

export function handleMessagesTapGameMention(gameId) {
  gameId = gameId.gameId;
  const obj = GameProfileActionCreatorsDefault;
  const obj2 = { gameId, gameProfileModalChecks: { shouldOpenGameProfile: true, gameId }, source: GameProfileAnalyticUtils.GameProfileSources.GameMention };
  obj.openGameProfileModal(obj2);
}
