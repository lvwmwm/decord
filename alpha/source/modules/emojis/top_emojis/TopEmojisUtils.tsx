// Module ID: 11562
// Function ID: 11563
// Name: TopEmojisUtils
// Dependencies: [1392, 6284, 6286, 11563, 2]
// Exports: maybeFetchTopEmojisByGuild

// Module 11562 (TopEmojisUtils)
import TopEmojisActionCreators from "TopEmojisActionCreators" /* 11563 */;
import UserStore from "UserStore" /* 1392 */;
import EmojiStore from "EmojiStore" /* 6284 */;
import TopEmojiStore from "TopEmojiStore" /* 6286 */;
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
