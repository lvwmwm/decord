// Module ID: 19328
// Function ID: 19329
// Name: useGuildFeedBannerContentWidth
// Dependencies: [19327, 12181, 2]
// Exports: default

// Module 19328 (useGuildFeedBannerContentWidth)
import useChatWidthDefault from "useChatWidth" /* 12181 */;
import GuildFeedConstants from "GuildFeedConstants" /* 19327 */;
import size from "module_2" /* 2 */;

let closure_2 = GuildFeedConstants.GUILD_FEED_CARD_MARGIN_HORIZONTAL;
const result = size.fileFinishedImporting("modules/guild_home/native/useGuildFeedBannerContentWidth.tsx");

export default function useGuildFeedBannerContentWidth() {
  return useChatWidthDefault() - 2 * closure_2;
};
