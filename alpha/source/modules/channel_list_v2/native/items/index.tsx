// Module ID: 18714
// Function ID: 18715
// Name: CategoryChannel
// Dependencies: [2, 18715, 18722, 18737]

// Module 18714 (CategoryChannel)
import RedesignCategory from "RedesignCategory" /* 18715 */;
import ThreadChannelDefault from "ThreadChannel" /* 18722 */;
import RedesignVoiceUserSummaryDefault from "RedesignVoiceUserSummary" /* 18737 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/channel_list_v2/native/items/index.tsx");

export const CategoryChannel = RedesignCategory.CategoryChannel;
export const SuggestedCategory = RedesignCategory.SuggestedCategory;
export const RecentlyActiveCategory = RedesignCategory.RecentlyActiveCategory;
export const renderCategoryItem = RedesignCategory.renderCategoryItem;
export const useCategoryStyles = RedesignCategory.useCategoryStyles;
export const ThreadChannel = ThreadChannelDefault;
export const RedesignVoiceUserSummary = RedesignVoiceUserSummaryDefault;
