// Module ID: 12133
// Function ID: 12134
// Name: handleMessagesTapGameMention
// Dependencies: [9340, 9345, 2]
// Exports: handleMessagesTapGameMention

// Module 12133 (handleMessagesTapGameMention)
import GameProfileActionCreatorsDefault from "GameProfileActionCreators" /* 9340 */;
import GameProfileAnalyticUtils from "GameProfileAnalyticUtils" /* 9345 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/handlers/handleMessagesTapGameMention.tsx");

export function handleMessagesTapGameMention(gameId) {
  gameId = gameId.gameId;
  const obj = GameProfileActionCreatorsDefault;
  const obj2 = { gameId, gameProfileModalChecks: { shouldOpenGameProfile: true, gameId }, source: GameProfileAnalyticUtils.GameProfileSources.GameMention };
  obj.openGameProfileModal(obj2);
}
