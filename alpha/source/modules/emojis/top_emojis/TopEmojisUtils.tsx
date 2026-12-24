// Module ID: 11544
// Function ID: 11545
// Name: TopEmojisUtils
// Dependencies: [1392, 6283, 6285, 11545, 2]
// Exports: maybeFetchTopEmojisByGuild

// Module 11544 (TopEmojisUtils)
import TopEmojisActionCreators from "TopEmojisActionCreators" /* 11545 */;
import UserStore from "UserStore" /* 1392 */;
import EmojiStore from "EmojiStore" /* 6283 */;
import TopEmojiStore from "TopEmojiStore" /* 6285 */;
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
