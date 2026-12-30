// Module ID: 19556
// Function ID: 19557
// Name: useGuildFeedBannerContentWidth
// Dependencies: [19555, 12446, 2]
// Exports: default

// Module 19556 (useGuildFeedBannerContentWidth)
import useChatWidthDefault from "useChatWidth" /* 12446 */;
import GuildFeedConstants from "GuildFeedConstants" /* 19555 */;
import size from "module_2" /* 2 */;

let closure_2 = GuildFeedConstants.GUILD_FEED_CARD_MARGIN_HORIZONTAL;
const result = size.fileFinishedImporting("modules/guild_home/native/useGuildFeedBannerContentWidth.tsx");

export default function useGuildFeedBannerContentWidth() {
  return useChatWidthDefault() - 2 * closure_2;
};
