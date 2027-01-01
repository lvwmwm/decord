// Module ID: 19589
// Function ID: 19590
// Name: useGuildFeedBannerContentWidth
// Dependencies: [19588, 12574, 2]
// Exports: default

// Module 19589 (useGuildFeedBannerContentWidth)
import useChatWidthDefault from "useChatWidth" /* 12574 */;
import GuildFeedConstants from "GuildFeedConstants" /* 19588 */;
import size from "module_2" /* 2 */;

let closure_2 = GuildFeedConstants.GUILD_FEED_CARD_MARGIN_HORIZONTAL;
const result = size.fileFinishedImporting("modules/guild_home/native/useGuildFeedBannerContentWidth.tsx");

export default function useGuildFeedBannerContentWidth() {
  return useChatWidthDefault() - 2 * closure_2;
};
