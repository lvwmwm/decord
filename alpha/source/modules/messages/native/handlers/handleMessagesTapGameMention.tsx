// Module ID: 12244
// Function ID: 12245
// Name: handleMessagesTapGameMention
// Dependencies: [9408, 9413, 2]
// Exports: handleMessagesTapGameMention

// Module 12244 (handleMessagesTapGameMention)
import GameProfileActionCreatorsDefault from "GameProfileActionCreators" /* 9408 */;
import GameProfileAnalyticUtils from "GameProfileAnalyticUtils" /* 9413 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/handlers/handleMessagesTapGameMention.tsx");

export function handleMessagesTapGameMention(gameId) {
  gameId = gameId.gameId;
  const obj = GameProfileActionCreatorsDefault;
  const obj2 = { gameId, gameProfileModalChecks: { shouldOpenGameProfile: true, gameId }, source: GameProfileAnalyticUtils.GameProfileSources.GameMention };
  obj.openGameProfileModal(obj2);
}
