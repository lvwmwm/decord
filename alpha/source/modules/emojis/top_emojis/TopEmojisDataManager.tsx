// Module ID: 20346
// Function ID: 20347
// Name: TopEmojisDataManager
// Dependencies: [5251, 1392, 7589, 10924, 2]

// Module 20346 (TopEmojisDataManager)
import EmojiConstants from "EmojiConstants" /* 1392 */;
import TopEmojisUtils from "TopEmojisUtils" /* 10924 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5251 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7589 */;
import size from "module_2" /* 2 */;

const EmojiInteractionPoint = EmojiConstants.EmojiInteractionPoint;
class TopEmojisDataManager extends AutomaticLifecycleManager {
  constructor() {
    const applyArgumentsResult = HermesBuiltin.applyArguments(this, new.target);
    applyArgumentsResult.actions = { EMOJI_INTERACTION_INITIATED: applyArgumentsResult.handleInteraction };
    return applyArgumentsResult;
  }
  handleInteraction(interaction) {
    const items = [EmojiInteractionPoint.EmojiButtonMouseEntered];
    if (items.includes(interaction.interaction)) {
      const guildId = SelectedGuildStore.getGuildId();
      const obj = TopEmojisUtils;
      const result = obj.maybeFetchTopEmojisByGuild(guildId);
    }
  }
}
const prototype = TopEmojisDataManager.prototype;
const topEmojisDataManager = new TopEmojisDataManager();
let result = size.fileFinishedImporting("modules/emojis/top_emojis/TopEmojisDataManager.tsx");

export default topEmojisDataManager;
