// Module ID: 12215
// Function ID: 12216
// Name: handleMessagesTapGameMention
// Dependencies: [8807, 8812, 2]
// Exports: handleMessagesTapGameMention

// Module 12215 (handleMessagesTapGameMention)
import GameProfileActionCreatorsDefault from "GameProfileActionCreators" /* 8807 */;
import GameProfileAnalyticUtils from "GameProfileAnalyticUtils" /* 8812 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/handlers/handleMessagesTapGameMention.tsx");

export function handleMessagesTapGameMention(gameId) {
  gameId = gameId.gameId;
  const obj = GameProfileActionCreatorsDefault;
  const obj2 = { gameId, gameProfileModalChecks: { shouldOpenGameProfile: true, gameId }, source: GameProfileAnalyticUtils.GameProfileSources.GameMention };
  obj.openGameProfileModal(obj2);
}
