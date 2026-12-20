// Module ID: 18408
// Function ID: 18409
// Name: CategoryChannel
// Dependencies: [2, 18409, 18416, 18432]

// Module 18408 (CategoryChannel)
import RedesignCategory from "RedesignCategory" /* 18409 */;
import ThreadChannelDefault from "ThreadChannel" /* 18416 */;
import RedesignVoiceUserSummaryDefault from "RedesignVoiceUserSummary" /* 18432 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/channel_list_v2/native/items/index.tsx");

export const CategoryChannel = RedesignCategory.CategoryChannel;
export const SuggestedCategory = RedesignCategory.SuggestedCategory;
export const RecentlyActiveCategory = RedesignCategory.RecentlyActiveCategory;
export const renderCategoryItem = RedesignCategory.renderCategoryItem;
export const useCategoryStyles = RedesignCategory.useCategoryStyles;
export const ThreadChannel = ThreadChannelDefault;
export const RedesignVoiceUserSummary = RedesignVoiceUserSummaryDefault;
