// Module ID: 11425
// Function ID: 11426
// Name: TopEmojisUtils
// Dependencies: [1391, 6185, 6187, 11426, 2]
// Exports: maybeFetchTopEmojisByGuild

// Module 11425 (TopEmojisUtils)
import TopEmojisActionCreators from "TopEmojisActionCreators" /* 11426 */;
import UserStore from "UserStore" /* 1391 */;
import EmojiStore from "EmojiStore" /* 6185 */;
import TopEmojiStore from "TopEmojiStore" /* 6187 */;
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
