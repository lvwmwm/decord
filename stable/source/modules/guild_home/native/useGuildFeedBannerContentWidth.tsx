// Module ID: 19049
// Function ID: 19050
// Name: useGuildFeedBannerContentWidth
// Dependencies: [19048, 11911, 2]
// Exports: default

// Module 19049 (useGuildFeedBannerContentWidth)
import useChatWidthDefault from "useChatWidth" /* 11911 */;
import GuildFeedConstants from "GuildFeedConstants" /* 19048 */;
import size from "module_2" /* 2 */;

let closure_2 = GuildFeedConstants.GUILD_FEED_CARD_MARGIN_HORIZONTAL;
const result = size.fileFinishedImporting("modules/guild_home/native/useGuildFeedBannerContentWidth.tsx");

export default function useGuildFeedBannerContentWidth() {
  return useChatWidthDefault() - 2 * closure_2;
};
