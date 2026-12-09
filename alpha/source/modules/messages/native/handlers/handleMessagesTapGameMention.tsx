// Module ID: 12168
// Function ID: 12169
// Name: handleMessagesTapGameMention
// Dependencies: [9356, 9361, 2]
// Exports: handleMessagesTapGameMention

// Module 12168 (handleMessagesTapGameMention)
import GameProfileActionCreatorsDefault from "GameProfileActionCreators" /* 9356 */;
import GameProfileAnalyticUtils from "GameProfileAnalyticUtils" /* 9361 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/handlers/handleMessagesTapGameMention.tsx");

export function handleMessagesTapGameMention(gameId) {
  gameId = gameId.gameId;
  const obj = GameProfileActionCreatorsDefault;
  const obj2 = { gameId, gameProfileModalChecks: { shouldOpenGameProfile: true, gameId }, source: GameProfileAnalyticUtils.GameProfileSources.GameMention };
  obj.openGameProfileModal(obj2);
}
