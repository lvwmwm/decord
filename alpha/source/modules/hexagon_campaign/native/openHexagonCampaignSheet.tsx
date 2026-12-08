// Module ID: 17050
// Function ID: 17051
// Name: openHexagonCampaignSheet
// Dependencies: [5620, 17051, 2124, 2]
// Exports: openHexagonCampaignSheet

// Module 17050 (openHexagonCampaignSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5620 */;
import size from "module_2" /* 2 */;

const HexagonCampaignSheet = "HexagonCampaignSheet";
const result = size.fileFinishedImporting("modules/hexagon_campaign/native/openHexagonCampaignSheet.tsx");

export const HEXAGON_CAMPAIGN_SHEET_KEY = "HexagonCampaignSheet";
export function openHexagonCampaignSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(17051, dependencyMap.paths), HexagonCampaignSheet);
}
