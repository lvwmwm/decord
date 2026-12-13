// Module ID: 18401
// Function ID: 18402
// Name: CategoryChannel
// Dependencies: [2, 18402, 18409, 18425]

// Module 18401 (CategoryChannel)
import RedesignCategory from "RedesignCategory" /* 18402 */;
import ThreadChannelDefault from "ThreadChannel" /* 18409 */;
import RedesignVoiceUserSummaryDefault from "RedesignVoiceUserSummary" /* 18425 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/channel_list_v2/native/items/index.tsx");

export const CategoryChannel = RedesignCategory.CategoryChannel;
export const SuggestedCategory = RedesignCategory.SuggestedCategory;
export const RecentlyActiveCategory = RedesignCategory.RecentlyActiveCategory;
export const renderCategoryItem = RedesignCategory.renderCategoryItem;
export const useCategoryStyles = RedesignCategory.useCategoryStyles;
export const ThreadChannel = ThreadChannelDefault;
export const RedesignVoiceUserSummary = RedesignVoiceUserSummaryDefault;
