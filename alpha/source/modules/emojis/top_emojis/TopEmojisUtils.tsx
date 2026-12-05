// Module ID: 10974
// Function ID: 10975
// Name: TopEmojisUtils
// Dependencies: [1389, 6063, 6065, 10975, 2]
// Exports: maybeFetchTopEmojisByGuild

// Module 10974 (TopEmojisUtils)
import TopEmojisActionCreators from "TopEmojisActionCreators" /* 10975 */;
import UserStore from "UserStore" /* 1389 */;
import EmojiStore from "EmojiStore" /* 6063 */;
import TopEmojiStore from "TopEmojiStore" /* 6065 */;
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
