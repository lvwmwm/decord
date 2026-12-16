// Module ID: 11013
// Function ID: 11014
// Name: TopEmojisUtils
// Dependencies: [1389, 6066, 6068, 11014, 2]
// Exports: maybeFetchTopEmojisByGuild

// Module 11013 (TopEmojisUtils)
import TopEmojisActionCreators from "TopEmojisActionCreators" /* 11014 */;
import UserStore from "UserStore" /* 1389 */;
import EmojiStore from "EmojiStore" /* 6066 */;
import TopEmojiStore from "TopEmojiStore" /* 6068 */;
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
