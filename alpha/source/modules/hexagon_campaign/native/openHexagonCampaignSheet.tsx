// Module ID: 16905
// Function ID: 16906
// Name: openHexagonCampaignSheet
// Dependencies: [5645, 16906, 2124, 2]
// Exports: openHexagonCampaignSheet

// Module 16905 (openHexagonCampaignSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import size from "module_2" /* 2 */;

const HexagonCampaignSheet = "HexagonCampaignSheet";
const result = size.fileFinishedImporting("modules/hexagon_campaign/native/openHexagonCampaignSheet.tsx");

export const HEXAGON_CAMPAIGN_SHEET_KEY = "HexagonCampaignSheet";
export function openHexagonCampaignSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(16906, dependencyMap.paths), HexagonCampaignSheet);
}
