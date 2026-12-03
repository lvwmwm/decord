// Module ID: 11966
// Function ID: 11967
// Name: handleMessagesTapGameMention
// Dependencies: [9295, 9300, 2]
// Exports: handleMessagesTapGameMention

// Module 11966 (handleMessagesTapGameMention)
import GameProfileActionCreatorsDefault from "GameProfileActionCreators" /* 9295 */;
import GameProfileAnalyticUtils from "GameProfileAnalyticUtils" /* 9300 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/handlers/handleMessagesTapGameMention.tsx");

export function handleMessagesTapGameMention(gameId) {
  gameId = gameId.gameId;
  const obj = GameProfileActionCreatorsDefault;
  const obj2 = { gameId, gameProfileModalChecks: { shouldOpenGameProfile: true, gameId }, source: GameProfileAnalyticUtils.GameProfileSources.GameMention };
  obj.openGameProfileModal(obj2);
}
