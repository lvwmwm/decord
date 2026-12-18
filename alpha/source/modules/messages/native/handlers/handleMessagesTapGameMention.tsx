// Module ID: 12418
// Function ID: 12419
// Name: handleMessagesTapGameMention
// Dependencies: [9513, 9518, 2]
// Exports: handleMessagesTapGameMention

// Module 12418 (handleMessagesTapGameMention)
import GameProfileActionCreatorsDefault from "GameProfileActionCreators" /* 9513 */;
import GameProfileAnalyticUtils from "GameProfileAnalyticUtils" /* 9518 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/handlers/handleMessagesTapGameMention.tsx");

export function handleMessagesTapGameMention(gameId) {
  gameId = gameId.gameId;
  const obj = GameProfileActionCreatorsDefault;
  const obj2 = { gameId, gameProfileModalChecks: { shouldOpenGameProfile: true, gameId }, source: GameProfileAnalyticUtils.GameProfileSources.GameMention };
  obj.openGameProfileModal(obj2);
}
