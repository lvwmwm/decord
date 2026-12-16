// Module ID: 12375
// Function ID: 12376
// Name: handleMessagesTapGameMention
// Dependencies: [9485, 9490, 2]
// Exports: handleMessagesTapGameMention

// Module 12375 (handleMessagesTapGameMention)
import GameProfileActionCreatorsDefault from "GameProfileActionCreators" /* 9485 */;
import GameProfileAnalyticUtils from "GameProfileAnalyticUtils" /* 9490 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/handlers/handleMessagesTapGameMention.tsx");

export function handleMessagesTapGameMention(gameId) {
  gameId = gameId.gameId;
  const obj = GameProfileActionCreatorsDefault;
  const obj2 = { gameId, gameProfileModalChecks: { shouldOpenGameProfile: true, gameId }, source: GameProfileAnalyticUtils.GameProfileSources.GameMention };
  obj.openGameProfileModal(obj2);
}
