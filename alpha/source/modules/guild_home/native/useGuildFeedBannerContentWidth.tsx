// Module ID: 18996
// Function ID: 18997
// Name: useGuildFeedBannerContentWidth
// Dependencies: [18995, 11896, 2]
// Exports: default

// Module 18996 (useGuildFeedBannerContentWidth)
import useChatWidthDefault from "useChatWidth" /* 11896 */;
import GuildFeedConstants from "GuildFeedConstants" /* 18995 */;
import size from "module_2" /* 2 */;

let closure_2 = GuildFeedConstants.GUILD_FEED_CARD_MARGIN_HORIZONTAL;
const result = size.fileFinishedImporting("modules/guild_home/native/useGuildFeedBannerContentWidth.tsx");

export default function useGuildFeedBannerContentWidth() {
  return useChatWidthDefault() - 2 * closure_2;
};
