// Module ID: 18852
// Function ID: 18853
// Name: CategoryChannel
// Dependencies: [2, 18853, 18860, 18875]

// Module 18852 (CategoryChannel)
import RedesignCategory from "RedesignCategory" /* 18853 */;
import ThreadChannelDefault from "ThreadChannel" /* 18860 */;
import RedesignVoiceUserSummaryDefault from "RedesignVoiceUserSummary" /* 18875 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/channel_list_v2/native/items/index.tsx");

export const CategoryChannel = RedesignCategory.CategoryChannel;
export const SuggestedCategory = RedesignCategory.SuggestedCategory;
export const RecentlyActiveCategory = RedesignCategory.RecentlyActiveCategory;
export const renderCategoryItem = RedesignCategory.renderCategoryItem;
export const useCategoryStyles = RedesignCategory.useCategoryStyles;
export const ThreadChannel = ThreadChannelDefault;
export const RedesignVoiceUserSummary = RedesignVoiceUserSummaryDefault;
