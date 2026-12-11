// Module ID: 18970
// Function ID: 18971
// Name: useGuildFeedBannerContentWidth
// Dependencies: [18969, 11883, 2]
// Exports: default

// Module 18970 (useGuildFeedBannerContentWidth)
import useChatWidthDefault from "useChatWidth" /* 11883 */;
import GuildFeedConstants from "GuildFeedConstants" /* 18969 */;
import size from "module_2" /* 2 */;

let closure_2 = GuildFeedConstants.GUILD_FEED_CARD_MARGIN_HORIZONTAL;
const result = size.fileFinishedImporting("modules/guild_home/native/useGuildFeedBannerContentWidth.tsx");

export default function useGuildFeedBannerContentWidth() {
  return useChatWidthDefault() - 2 * closure_2;
};
