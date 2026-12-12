// Module ID: 18400
// Function ID: 18401
// Name: CategoryChannel
// Dependencies: [2, 18401, 18408, 18424]

// Module 18400 (CategoryChannel)
import RedesignCategory from "RedesignCategory" /* 18401 */;
import ThreadChannelDefault from "ThreadChannel" /* 18408 */;
import RedesignVoiceUserSummaryDefault from "RedesignVoiceUserSummary" /* 18424 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/channel_list_v2/native/items/index.tsx");

export const CategoryChannel = RedesignCategory.CategoryChannel;
export const SuggestedCategory = RedesignCategory.SuggestedCategory;
export const RecentlyActiveCategory = RedesignCategory.RecentlyActiveCategory;
export const renderCategoryItem = RedesignCategory.renderCategoryItem;
export const useCategoryStyles = RedesignCategory.useCategoryStyles;
export const ThreadChannel = ThreadChannelDefault;
export const RedesignVoiceUserSummary = RedesignVoiceUserSummaryDefault;
