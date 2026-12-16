// Module ID: 19150
// Function ID: 19151
// Name: useGuildFeedBannerContentWidth
// Dependencies: [19149, 11987, 2]
// Exports: default

// Module 19150 (useGuildFeedBannerContentWidth)
import useChatWidthDefault from "useChatWidth" /* 11987 */;
import GuildFeedConstants from "GuildFeedConstants" /* 19149 */;
import size from "module_2" /* 2 */;

let closure_2 = GuildFeedConstants.GUILD_FEED_CARD_MARGIN_HORIZONTAL;
const result = size.fileFinishedImporting("modules/guild_home/native/useGuildFeedBannerContentWidth.tsx");

export default function useGuildFeedBannerContentWidth() {
  return useChatWidthDefault() - 2 * closure_2;
};
