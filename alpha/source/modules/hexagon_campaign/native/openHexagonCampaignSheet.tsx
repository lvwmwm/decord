// Module ID: 16839
// Function ID: 16840
// Name: openHexagonCampaignSheet
// Dependencies: [5581, 16840, 2123, 2]
// Exports: openHexagonCampaignSheet

// Module 16839 (openHexagonCampaignSheet)
import asyncRequire from "asyncRequire" /* 2123 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5581 */;
import size from "module_2" /* 2 */;

const HexagonCampaignSheet = "HexagonCampaignSheet";
const result = size.fileFinishedImporting("modules/hexagon_campaign/native/openHexagonCampaignSheet.tsx");

export const HEXAGON_CAMPAIGN_SHEET_KEY = "HexagonCampaignSheet";
export function openHexagonCampaignSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(16840, dependencyMap.paths), HexagonCampaignSheet);
}
