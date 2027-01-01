// Module ID: 12931
// Function ID: 12932
// Name: handleMessagesTapGameMention
// Dependencies: [9605, 9610, 2]
// Exports: handleMessagesTapGameMention

// Module 12931 (handleMessagesTapGameMention)
import GameProfileActionCreatorsDefault from "GameProfileActionCreators" /* 9605 */;
import GameProfileAnalyticUtils from "GameProfileAnalyticUtils" /* 9610 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/handlers/handleMessagesTapGameMention.tsx");

export function handleMessagesTapGameMention(gameId) {
  gameId = gameId.gameId;
  const obj = GameProfileActionCreatorsDefault;
  const obj2 = { gameId, gameProfileModalChecks: { shouldOpenGameProfile: true, gameId }, source: GameProfileAnalyticUtils.GameProfileSources.GameMention };
  obj.openGameProfileModal(obj2);
}
