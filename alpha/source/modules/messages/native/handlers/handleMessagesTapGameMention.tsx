// Module ID: 12589
// Function ID: 12590
// Name: handleMessagesTapGameMention
// Dependencies: [9485, 9490, 2]
// Exports: handleMessagesTapGameMention

// Module 12589 (handleMessagesTapGameMention)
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
