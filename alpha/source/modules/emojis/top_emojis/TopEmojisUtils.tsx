// Module ID: 11021
// Function ID: 11022
// Name: TopEmojisUtils
// Dependencies: [1389, 6067, 6069, 11022, 2]
// Exports: maybeFetchTopEmojisByGuild

// Module 11021 (TopEmojisUtils)
import TopEmojisActionCreators from "TopEmojisActionCreators" /* 11022 */;
import UserStore from "UserStore" /* 1389 */;
import EmojiStore from "EmojiStore" /* 6067 */;
import TopEmojiStore from "TopEmojiStore" /* 6069 */;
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
