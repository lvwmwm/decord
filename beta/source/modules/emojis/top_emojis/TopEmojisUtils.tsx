// Module ID: 9601
// Function ID: 9602
// Name: TopEmojisUtils
// Dependencies: [1388, 6941, 6943, 9602, 2]
// Exports: maybeFetchTopEmojisByGuild

// Module 9601 (TopEmojisUtils)
import TopEmojisActionCreators from "TopEmojisActionCreators" /* 9602 */;
import UserStore from "UserStore" /* 1388 */;
import EmojiStore from "EmojiStore" /* 6941 */;
import TopEmojiStore from "TopEmojiStore" /* 6943 */;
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
