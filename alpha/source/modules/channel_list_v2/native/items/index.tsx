// Module ID: 18717
// Function ID: 18718
// Name: CategoryChannel
// Dependencies: [2, 18718, 18725, 18740]

// Module 18717 (CategoryChannel)
import RedesignCategory from "RedesignCategory" /* 18718 */;
import ThreadChannelDefault from "ThreadChannel" /* 18725 */;
import RedesignVoiceUserSummaryDefault from "RedesignVoiceUserSummary" /* 18740 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/channel_list_v2/native/items/index.tsx");

export const CategoryChannel = RedesignCategory.CategoryChannel;
export const SuggestedCategory = RedesignCategory.SuggestedCategory;
export const RecentlyActiveCategory = RedesignCategory.RecentlyActiveCategory;
export const renderCategoryItem = RedesignCategory.renderCategoryItem;
export const useCategoryStyles = RedesignCategory.useCategoryStyles;
export const ThreadChannel = ThreadChannelDefault;
export const RedesignVoiceUserSummary = RedesignVoiceUserSummaryDefault;
