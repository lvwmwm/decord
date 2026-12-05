// Module ID: 10924
// Function ID: 10925
// Name: TopEmojisUtils
// Dependencies: [1389, 6090, 6092, 10925, 2]
// Exports: maybeFetchTopEmojisByGuild

// Module 10924 (TopEmojisUtils)
import TopEmojisActionCreators from "TopEmojisActionCreators" /* 10925 */;
import UserStore from "UserStore" /* 1389 */;
import EmojiStore from "EmojiStore" /* 6090 */;
import TopEmojiStore from "TopEmojiStore" /* 6092 */;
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
