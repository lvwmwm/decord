// Module ID: 19478
// Function ID: 19479
// Name: useGuildFeedBannerContentWidth
// Dependencies: [19477, 12350, 2]
// Exports: default

// Module 19478 (useGuildFeedBannerContentWidth)
import useChatWidthDefault from "useChatWidth" /* 12350 */;
import GuildFeedConstants from "GuildFeedConstants" /* 19477 */;
import size from "module_2" /* 2 */;

let closure_2 = GuildFeedConstants.GUILD_FEED_CARD_MARGIN_HORIZONTAL;
const result = size.fileFinishedImporting("modules/guild_home/native/useGuildFeedBannerContentWidth.tsx");

export default function useGuildFeedBannerContentWidth() {
  return useChatWidthDefault() - 2 * closure_2;
};
