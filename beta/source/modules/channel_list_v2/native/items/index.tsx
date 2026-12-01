// Module ID: 17849
// Function ID: 17850
// Name: CategoryChannel
// Dependencies: [2, 17850, 17857, 17873]

// Module 17849 (CategoryChannel)
import RedesignCategory from "RedesignCategory" /* 17850 */;
import ThreadChannelDefault from "ThreadChannel" /* 17857 */;
import RedesignVoiceUserSummaryDefault from "RedesignVoiceUserSummary" /* 17873 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/channel_list_v2/native/items/index.tsx");

export const CategoryChannel = RedesignCategory.CategoryChannel;
export const SuggestedCategory = RedesignCategory.SuggestedCategory;
export const RecentlyActiveCategory = RedesignCategory.RecentlyActiveCategory;
export const renderCategoryItem = RedesignCategory.renderCategoryItem;
export const useCategoryStyles = RedesignCategory.useCategoryStyles;
export const ThreadChannel = ThreadChannelDefault;
export const RedesignVoiceUserSummary = RedesignVoiceUserSummaryDefault;
