// Module ID: 17035
// Function ID: 17036
// Name: openHexagonCampaignSheet
// Dependencies: [5617, 17036, 2124, 2]
// Exports: openHexagonCampaignSheet

// Module 17035 (openHexagonCampaignSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5617 */;
import size from "module_2" /* 2 */;

const HexagonCampaignSheet = "HexagonCampaignSheet";
const result = size.fileFinishedImporting("modules/hexagon_campaign/native/openHexagonCampaignSheet.tsx");

export const HEXAGON_CAMPAIGN_SHEET_KEY = "HexagonCampaignSheet";
export function openHexagonCampaignSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(17036, dependencyMap.paths), HexagonCampaignSheet);
}
