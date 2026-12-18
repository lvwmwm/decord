// Module ID: 11217
// Function ID: 11218
// Name: TopEmojisUtils
// Dependencies: [1391, 6213, 6215, 11218, 2]
// Exports: maybeFetchTopEmojisByGuild

// Module 11217 (TopEmojisUtils)
import TopEmojisActionCreators from "TopEmojisActionCreators" /* 11218 */;
import UserStore from "UserStore" /* 1391 */;
import EmojiStore from "EmojiStore" /* 6213 */;
import TopEmojiStore from "TopEmojiStore" /* 6215 */;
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
