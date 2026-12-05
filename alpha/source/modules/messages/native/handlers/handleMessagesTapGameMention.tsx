// Module ID: 12086
// Function ID: 12087
// Name: handleMessagesTapGameMention
// Dependencies: [9331, 9336, 2]
// Exports: handleMessagesTapGameMention

// Module 12086 (handleMessagesTapGameMention)
import GameProfileActionCreatorsDefault from "GameProfileActionCreators" /* 9331 */;
import GameProfileAnalyticUtils from "GameProfileAnalyticUtils" /* 9336 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/handlers/handleMessagesTapGameMention.tsx");

export function handleMessagesTapGameMention(gameId) {
  gameId = gameId.gameId;
  const obj = GameProfileActionCreatorsDefault;
  const obj2 = { gameId, gameProfileModalChecks: { shouldOpenGameProfile: true, gameId }, source: GameProfileAnalyticUtils.GameProfileSources.GameMention };
  obj.openGameProfileModal(obj2);
}
