// Module ID: 12714
// Function ID: 12715
// Name: handleMessagesTapGameMention
// Dependencies: [9605, 9610, 2]
// Exports: handleMessagesTapGameMention

// Module 12714 (handleMessagesTapGameMention)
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
