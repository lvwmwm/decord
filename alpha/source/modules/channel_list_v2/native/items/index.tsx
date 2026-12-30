// Module ID: 18929
// Function ID: 18930
// Name: CategoryChannel
// Dependencies: [2, 18930, 18937, 18952]

// Module 18929 (CategoryChannel)
import RedesignCategory from "RedesignCategory" /* 18930 */;
import ThreadChannelDefault from "ThreadChannel" /* 18937 */;
import RedesignVoiceUserSummaryDefault from "RedesignVoiceUserSummary" /* 18952 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/channel_list_v2/native/items/index.tsx");

export const CategoryChannel = RedesignCategory.CategoryChannel;
export const SuggestedCategory = RedesignCategory.SuggestedCategory;
export const RecentlyActiveCategory = RedesignCategory.RecentlyActiveCategory;
export const renderCategoryItem = RedesignCategory.renderCategoryItem;
export const useCategoryStyles = RedesignCategory.useCategoryStyles;
export const ThreadChannel = ThreadChannelDefault;
export const RedesignVoiceUserSummary = RedesignVoiceUserSummaryDefault;
