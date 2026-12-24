// Module ID: 12704
// Function ID: 12705
// Name: handleMessagesTapGameMention
// Dependencies: [9599, 9604, 2]
// Exports: handleMessagesTapGameMention

// Module 12704 (handleMessagesTapGameMention)
import GameProfileActionCreatorsDefault from "GameProfileActionCreators" /* 9599 */;
import GameProfileAnalyticUtils from "GameProfileAnalyticUtils" /* 9604 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/handlers/handleMessagesTapGameMention.tsx");

export function handleMessagesTapGameMention(gameId) {
  gameId = gameId.gameId;
  const obj = GameProfileActionCreatorsDefault;
  const obj2 = { gameId, gameProfileModalChecks: { shouldOpenGameProfile: true, gameId }, source: GameProfileAnalyticUtils.GameProfileSources.GameMention };
  obj.openGameProfileModal(obj2);
}
