// Module ID: 12033
// Function ID: 12034
// Name: handleMessagesTapGameMention
// Dependencies: [9358, 9363, 2]
// Exports: handleMessagesTapGameMention

// Module 12033 (handleMessagesTapGameMention)
import GameProfileActionCreatorsDefault from "GameProfileActionCreators" /* 9358 */;
import GameProfileAnalyticUtils from "GameProfileAnalyticUtils" /* 9363 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/handlers/handleMessagesTapGameMention.tsx");

export function handleMessagesTapGameMention(gameId) {
  gameId = gameId.gameId;
  const obj = GameProfileActionCreatorsDefault;
  const obj2 = { gameId, gameProfileModalChecks: { shouldOpenGameProfile: true, gameId }, source: GameProfileAnalyticUtils.GameProfileSources.GameMention };
  obj.openGameProfileModal(obj2);
}
