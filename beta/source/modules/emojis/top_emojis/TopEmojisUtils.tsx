// Module ID: 9544
// Function ID: 9545
// Name: TopEmojisUtils
// Dependencies: [1388, 6884, 6886, 9545, 2]
// Exports: maybeFetchTopEmojisByGuild

// Module 9544 (TopEmojisUtils)
import TopEmojisActionCreators from "TopEmojisActionCreators" /* 9545 */;
import UserStore from "UserStore" /* 1388 */;
import EmojiStore from "EmojiStore" /* 6884 */;
import TopEmojiStore from "TopEmojiStore" /* 6886 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/emojis/top_emojis/TopEmojisUtils.tsx");

export function maybeFetchTopEmojisByGuild(guildId) {
  if (null != guildId) {
    if (null != UserStore.getCurrentUser()) {
      const topEmojisMetadata = EmojiStore.getTopEmojisMetadata(guildId);
      if (null != topEmojisMetadata) {
        const topEmojisTTL = topEmojisMetadata.topEmojisTTL;
        if (null != topEmojisTTL) {
          const _Date = Date;
        }
      }
      if (!TopEmojiStore.getIsFetching(guildId)) {
        const obj = TopEmojisActionCreators;
        const topEmojis = obj.fetchTopEmojis(guildId);
      }
    }
  }
}
