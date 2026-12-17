// Module ID: 19193
// Function ID: 19194
// Name: useGuildFeedBannerContentWidth
// Dependencies: [19192, 11999, 2]
// Exports: default

// Module 19193 (useGuildFeedBannerContentWidth)
import useChatWidthDefault from "useChatWidth" /* 11999 */;
import GuildFeedConstants from "GuildFeedConstants" /* 19192 */;
import size from "module_2" /* 2 */;

let closure_2 = GuildFeedConstants.GUILD_FEED_CARD_MARGIN_HORIZONTAL;
const result = size.fileFinishedImporting("modules/guild_home/native/useGuildFeedBannerContentWidth.tsx");

export default function useGuildFeedBannerContentWidth() {
  return useChatWidthDefault() - 2 * closure_2;
};
