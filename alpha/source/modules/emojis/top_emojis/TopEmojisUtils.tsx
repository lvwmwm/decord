// Module ID: 11196
// Function ID: 11197
// Name: TopEmojisUtils
// Dependencies: [1391, 6203, 6205, 11197, 2]
// Exports: maybeFetchTopEmojisByGuild

// Module 11196 (TopEmojisUtils)
import TopEmojisActionCreators from "TopEmojisActionCreators" /* 11197 */;
import UserStore from "UserStore" /* 1391 */;
import EmojiStore from "EmojiStore" /* 6203 */;
import TopEmojiStore from "TopEmojiStore" /* 6205 */;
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
