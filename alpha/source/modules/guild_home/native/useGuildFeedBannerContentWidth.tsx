// Module ID: 19331
// Function ID: 19332
// Name: useGuildFeedBannerContentWidth
// Dependencies: [19330, 12183, 2]
// Exports: default

// Module 19331 (useGuildFeedBannerContentWidth)
import useChatWidthDefault from "useChatWidth" /* 12183 */;
import GuildFeedConstants from "GuildFeedConstants" /* 19330 */;
import size from "module_2" /* 2 */;

let closure_2 = GuildFeedConstants.GUILD_FEED_CARD_MARGIN_HORIZONTAL;
const result = size.fileFinishedImporting("modules/guild_home/native/useGuildFeedBannerContentWidth.tsx");

export default function useGuildFeedBannerContentWidth() {
  return useChatWidthDefault() - 2 * closure_2;
};
