// Module ID: 18948
// Function ID: 18949
// Name: CategoryChannel
// Dependencies: [2, 18949, 18956, 18971]

// Module 18948 (CategoryChannel)
import RedesignCategory from "RedesignCategory" /* 18949 */;
import ThreadChannelDefault from "ThreadChannel" /* 18956 */;
import RedesignVoiceUserSummaryDefault from "RedesignVoiceUserSummary" /* 18971 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/channel_list_v2/native/items/index.tsx");

export const CategoryChannel = RedesignCategory.CategoryChannel;
export const SuggestedCategory = RedesignCategory.SuggestedCategory;
export const RecentlyActiveCategory = RedesignCategory.RecentlyActiveCategory;
export const renderCategoryItem = RedesignCategory.renderCategoryItem;
export const useCategoryStyles = RedesignCategory.useCategoryStyles;
export const ThreadChannel = ThreadChannelDefault;
export const RedesignVoiceUserSummary = RedesignVoiceUserSummaryDefault;
