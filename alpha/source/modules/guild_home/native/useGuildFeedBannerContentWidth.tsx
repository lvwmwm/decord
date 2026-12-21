// Module ID: 19336
// Function ID: 19337
// Name: useGuildFeedBannerContentWidth
// Dependencies: [19335, 12226, 2]
// Exports: default

// Module 19336 (useGuildFeedBannerContentWidth)
import useChatWidthDefault from "useChatWidth" /* 12226 */;
import GuildFeedConstants from "GuildFeedConstants" /* 19335 */;
import size from "module_2" /* 2 */;

let closure_2 = GuildFeedConstants.GUILD_FEED_CARD_MARGIN_HORIZONTAL;
const result = size.fileFinishedImporting("modules/guild_home/native/useGuildFeedBannerContentWidth.tsx");

export default function useGuildFeedBannerContentWidth() {
  return useChatWidthDefault() - 2 * closure_2;
};
