// Module ID: 12377
// Function ID: 12378
// Name: handleMessagesTapGameMention
// Dependencies: [9487, 9492, 2]
// Exports: handleMessagesTapGameMention

// Module 12377 (handleMessagesTapGameMention)
import GameProfileActionCreatorsDefault from "GameProfileActionCreators" /* 9487 */;
import GameProfileAnalyticUtils from "GameProfileAnalyticUtils" /* 9492 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/handlers/handleMessagesTapGameMention.tsx");

export function handleMessagesTapGameMention(gameId) {
  gameId = gameId.gameId;
  const obj = GameProfileActionCreatorsDefault;
  const obj2 = { gameId, gameProfileModalChecks: { shouldOpenGameProfile: true, gameId }, source: GameProfileAnalyticUtils.GameProfileSources.GameMention };
  obj.openGameProfileModal(obj2);
}
