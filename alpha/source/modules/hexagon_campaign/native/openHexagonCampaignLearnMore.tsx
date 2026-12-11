// Module ID: 16679
// Function ID: 16680
// Name: openHexagonCampaignLearnMore
// Dependencies: [5267, 5950, 2]
// Exports: openHexagonCampaignLearnMore

// Module 16679 (openHexagonCampaignLearnMore)
import HexagonCampaignConstants from "HexagonCampaignConstants" /* 5267 */;
import LinkingDefault from "Linking" /* 5950 */;
import size from "module_2" /* 2 */;

let closure_2 = HexagonCampaignConstants.HEXAGON_CAMPAIGN_LEARN_MORE_URL;
const result = size.fileFinishedImporting("modules/hexagon_campaign/native/openHexagonCampaignLearnMore.tsx");

export function openHexagonCampaignLearnMore() {
  const obj = LinkingDefault;
  obj.openURL(closure_2);
}
