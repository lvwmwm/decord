// Module ID: 18257
// Function ID: 18258
// Name: CategoryChannel
// Dependencies: [2, 18258, 18265, 18281]

// Module 18257 (CategoryChannel)
import RedesignCategory from "RedesignCategory" /* 18258 */;
import ThreadChannelDefault from "ThreadChannel" /* 18265 */;
import RedesignVoiceUserSummaryDefault from "RedesignVoiceUserSummary" /* 18281 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/channel_list_v2/native/items/index.tsx");

export const CategoryChannel = RedesignCategory.CategoryChannel;
export const SuggestedCategory = RedesignCategory.SuggestedCategory;
export const RecentlyActiveCategory = RedesignCategory.RecentlyActiveCategory;
export const renderCategoryItem = RedesignCategory.renderCategoryItem;
export const useCategoryStyles = RedesignCategory.useCategoryStyles;
export const ThreadChannel = ThreadChannelDefault;
export const RedesignVoiceUserSummary = RedesignVoiceUserSummaryDefault;
