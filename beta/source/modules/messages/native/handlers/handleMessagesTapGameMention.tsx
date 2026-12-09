// Module ID: 12123
// Function ID: 12124
// Name: handleMessagesTapGameMention
// Dependencies: [9332, 9337, 2]
// Exports: handleMessagesTapGameMention

// Module 12123 (handleMessagesTapGameMention)
import GameProfileActionCreatorsDefault from "GameProfileActionCreators" /* 9332 */;
import GameProfileAnalyticUtils from "GameProfileAnalyticUtils" /* 9337 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/handlers/handleMessagesTapGameMention.tsx");

export function handleMessagesTapGameMention(gameId) {
  gameId = gameId.gameId;
  const obj = GameProfileActionCreatorsDefault;
  const obj2 = { gameId, gameProfileModalChecks: { shouldOpenGameProfile: true, gameId }, source: GameProfileAnalyticUtils.GameProfileSources.GameMention };
  obj.openGameProfileModal(obj2);
}
