// Module ID: 19470
// Function ID: 19471
// Name: useGuildFeedBannerContentWidth
// Dependencies: [19469, 12348, 2]
// Exports: default

// Module 19470 (useGuildFeedBannerContentWidth)
import useChatWidthDefault from "useChatWidth" /* 12348 */;
import GuildFeedConstants from "GuildFeedConstants" /* 19469 */;
import size from "module_2" /* 2 */;

let closure_2 = GuildFeedConstants.GUILD_FEED_CARD_MARGIN_HORIZONTAL;
const result = size.fileFinishedImporting("modules/guild_home/native/useGuildFeedBannerContentWidth.tsx");

export default function useGuildFeedBannerContentWidth() {
  return useChatWidthDefault() - 2 * closure_2;
};
