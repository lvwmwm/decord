// Module ID: 11011
// Function ID: 11012
// Name: TopEmojisUtils
// Dependencies: [1389, 6064, 6066, 11012, 2]
// Exports: maybeFetchTopEmojisByGuild

// Module 11011 (TopEmojisUtils)
import TopEmojisActionCreators from "TopEmojisActionCreators" /* 11012 */;
import UserStore from "UserStore" /* 1389 */;
import EmojiStore from "EmojiStore" /* 6064 */;
import TopEmojiStore from "TopEmojiStore" /* 6066 */;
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
