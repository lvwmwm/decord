// Module ID: 11539
// Function ID: 11540
// Name: TopEmojisUtils
// Dependencies: [1392, 6281, 6283, 11540, 2]
// Exports: maybeFetchTopEmojisByGuild

// Module 11539 (TopEmojisUtils)
import TopEmojisActionCreators from "TopEmojisActionCreators" /* 11540 */;
import UserStore from "UserStore" /* 1392 */;
import EmojiStore from "EmojiStore" /* 6281 */;
import TopEmojiStore from "TopEmojiStore" /* 6283 */;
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
