// Module ID: 12712
// Function ID: 12713
// Name: handleMessagesTapGameMention
// Dependencies: [9604, 9609, 2]
// Exports: handleMessagesTapGameMention

// Module 12712 (handleMessagesTapGameMention)
import GameProfileActionCreatorsDefault from "GameProfileActionCreators" /* 9604 */;
import GameProfileAnalyticUtils from "GameProfileAnalyticUtils" /* 9609 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/handlers/handleMessagesTapGameMention.tsx");

export function handleMessagesTapGameMention(gameId) {
  gameId = gameId.gameId;
  const obj = GameProfileActionCreatorsDefault;
  const obj2 = { gameId, gameProfileModalChecks: { shouldOpenGameProfile: true, gameId }, source: GameProfileAnalyticUtils.GameProfileSources.GameMention };
  obj.openGameProfileModal(obj2);
}
