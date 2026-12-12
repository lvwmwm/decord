// Module ID: 19036
// Function ID: 19037
// Name: useGuildFeedBannerContentWidth
// Dependencies: [19035, 11909, 2]
// Exports: default

// Module 19036 (useGuildFeedBannerContentWidth)
import useChatWidthDefault from "useChatWidth" /* 11909 */;
import GuildFeedConstants from "GuildFeedConstants" /* 19035 */;
import size from "module_2" /* 2 */;

let closure_2 = GuildFeedConstants.GUILD_FEED_CARD_MARGIN_HORIZONTAL;
const result = size.fileFinishedImporting("modules/guild_home/native/useGuildFeedBannerContentWidth.tsx");

export default function useGuildFeedBannerContentWidth() {
  return useChatWidthDefault() - 2 * closure_2;
};
