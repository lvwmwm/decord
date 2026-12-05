// Module ID: 16987
// Function ID: 16988
// Name: openHexagonCampaignSheet
// Dependencies: [5616, 16988, 2124, 2]
// Exports: openHexagonCampaignSheet

// Module 16987 (openHexagonCampaignSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5616 */;
import size from "module_2" /* 2 */;

const HexagonCampaignSheet = "HexagonCampaignSheet";
const result = size.fileFinishedImporting("modules/hexagon_campaign/native/openHexagonCampaignSheet.tsx");

export const HEXAGON_CAMPAIGN_SHEET_KEY = "HexagonCampaignSheet";
export function openHexagonCampaignSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(16988, dependencyMap.paths), HexagonCampaignSheet);
}
