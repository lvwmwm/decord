// Module ID: 6055
// Function ID: 6056
// Name: QuestTypes
// Dependencies: [6056, 2, 6057, 6058]

// Module 6055 (QuestTypes)
import QuestRewardCodePlatforms from "QuestRewardCodePlatforms" /* 6056 */;
import QuestContent from "QuestContent" /* 6057 */;
import AdPlacement from "AdPlacement" /* 6058 */;
import size from "module_2" /* 2 */;

const values = Object.values(QuestRewardCodePlatforms.QuestRewardCodePlatforms);
const set = new Set(values.filter((item) => typeof item === "number"));
const result = size.fileFinishedImporting("modules/quests/QuestTypes.tsx");
const QuestRewardCodePlatforms_export = QuestRewardCodePlatforms.QuestRewardCodePlatforms;
const QuestContent_export = QuestContent.QuestContent;
const AdPlacement_export = AdPlacement.AdPlacement;

export const QuestsVisibleMessagesChangedSource = { FIRST_LAYOUT: "FIRST_LAYOUT", SCROLL: "SCROLL", VISIBILITY_CHANGED: "VISIBILITY_CHANGED" };
export const QUEST_REWARD_CODE_PLATFORMS_SET = set;
export { QuestRewardCodePlatforms_export as QuestRewardCodePlatforms };
export { QuestContent_export as QuestContent };
export { AdPlacement_export as AdPlacement };
export const QuestConsoleStartErrorLocal = { GENERIC: "generic", RATE_LIMITED: "rate_limited" };
export const TaskPlatformScreen = { DESKTOP: "desktop", CONSOLE: "console", SELECT: "select" };
export const VideoPauseReason = { PAUSE_BUTTON: "PAUSE_BUTTON", LOST_FOCUS: "LOST_FOCUS", MODAL_CLOSED: "MODAL_CLOSED", ANOTHER_MODAL_OPENED: "ANOTHER_MODAL_OPENED", PICTURE_IN_PICTURE: "PICTURE_IN_PICTURE" };
