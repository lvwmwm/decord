// Module ID: 12211
// Function ID: 12212
// Name: handleMessagesTapGameMention
// Dependencies: [9392, 9397, 2]
// Exports: handleMessagesTapGameMention

// Module 12211 (handleMessagesTapGameMention)
import GameProfileActionCreatorsDefault from "GameProfileActionCreators" /* 9392 */;
import GameProfileAnalyticUtils from "GameProfileAnalyticUtils" /* 9397 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/handlers/handleMessagesTapGameMention.tsx");

export function handleMessagesTapGameMention(gameId) {
  gameId = gameId.gameId;
  const obj = GameProfileActionCreatorsDefault;
  const obj2 = { gameId, gameProfileModalChecks: { shouldOpenGameProfile: true, gameId }, source: GameProfileAnalyticUtils.GameProfileSources.GameMention };
  obj.openGameProfileModal(obj2);
}
