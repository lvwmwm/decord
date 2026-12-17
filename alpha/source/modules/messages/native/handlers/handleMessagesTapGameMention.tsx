// Module ID: 12388
// Function ID: 12389
// Name: handleMessagesTapGameMention
// Dependencies: [9497, 9502, 2]
// Exports: handleMessagesTapGameMention

// Module 12388 (handleMessagesTapGameMention)
import GameProfileActionCreatorsDefault from "GameProfileActionCreators" /* 9497 */;
import GameProfileAnalyticUtils from "GameProfileAnalyticUtils" /* 9502 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/handlers/handleMessagesTapGameMention.tsx");

export function handleMessagesTapGameMention(gameId) {
  gameId = gameId.gameId;
  const obj = GameProfileActionCreatorsDefault;
  const obj2 = { gameId, gameProfileModalChecks: { shouldOpenGameProfile: true, gameId }, source: GameProfileAnalyticUtils.GameProfileSources.GameMention };
  obj.openGameProfileModal(obj2);
}
