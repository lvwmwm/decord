// Module ID: 17037
// Function ID: 17038
// Name: openHexagonCampaignSheet
// Dependencies: [5619, 17038, 2124, 2]
// Exports: openHexagonCampaignSheet

// Module 17037 (openHexagonCampaignSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5619 */;
import size from "module_2" /* 2 */;

const HexagonCampaignSheet = "HexagonCampaignSheet";
const result = size.fileFinishedImporting("modules/hexagon_campaign/native/openHexagonCampaignSheet.tsx");

export const HEXAGON_CAMPAIGN_SHEET_KEY = "HexagonCampaignSheet";
export function openHexagonCampaignSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(17038, dependencyMap.paths), HexagonCampaignSheet);
}
