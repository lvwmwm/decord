// Module ID: 12228
// Function ID: 12229
// Name: handleMessagesTapGameMention
// Dependencies: [9403, 9408, 2]
// Exports: handleMessagesTapGameMention

// Module 12228 (handleMessagesTapGameMention)
import GameProfileActionCreatorsDefault from "GameProfileActionCreators" /* 9403 */;
import GameProfileAnalyticUtils from "GameProfileAnalyticUtils" /* 9408 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/handlers/handleMessagesTapGameMention.tsx");

export function handleMessagesTapGameMention(gameId) {
  gameId = gameId.gameId;
  const obj = GameProfileActionCreatorsDefault;
  const obj2 = { gameId, gameProfileModalChecks: { shouldOpenGameProfile: true, gameId }, source: GameProfileAnalyticUtils.GameProfileSources.GameMention };
  obj.openGameProfileModal(obj2);
}
