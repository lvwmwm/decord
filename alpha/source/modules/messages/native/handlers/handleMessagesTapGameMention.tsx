// Module ID: 12706
// Function ID: 12707
// Name: handleMessagesTapGameMention
// Dependencies: [9601, 9606, 2]
// Exports: handleMessagesTapGameMention

// Module 12706 (handleMessagesTapGameMention)
import GameProfileActionCreatorsDefault from "GameProfileActionCreators" /* 9601 */;
import GameProfileAnalyticUtils from "GameProfileAnalyticUtils" /* 9606 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/handlers/handleMessagesTapGameMention.tsx");

export function handleMessagesTapGameMention(gameId) {
  gameId = gameId.gameId;
  const obj = GameProfileActionCreatorsDefault;
  const obj2 = { gameId, gameProfileModalChecks: { shouldOpenGameProfile: true, gameId }, source: GameProfileAnalyticUtils.GameProfileSources.GameMention };
  obj.openGameProfileModal(obj2);
}
