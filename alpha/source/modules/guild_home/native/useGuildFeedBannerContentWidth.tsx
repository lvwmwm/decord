// Module ID: 19456
// Function ID: 19457
// Name: useGuildFeedBannerContentWidth
// Dependencies: [19455, 12342, 2]
// Exports: default

// Module 19456 (useGuildFeedBannerContentWidth)
import useChatWidthDefault from "useChatWidth" /* 12342 */;
import GuildFeedConstants from "GuildFeedConstants" /* 19455 */;
import size from "module_2" /* 2 */;

let closure_2 = GuildFeedConstants.GUILD_FEED_CARD_MARGIN_HORIZONTAL;
const result = size.fileFinishedImporting("modules/guild_home/native/useGuildFeedBannerContentWidth.tsx");

export default function useGuildFeedBannerContentWidth() {
  return useChatWidthDefault() - 2 * closure_2;
};
