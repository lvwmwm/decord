// Module ID: 16657
// Function ID: 16658
// Name: openHexagonCampaignLearnMore
// Dependencies: [5263, 5947, 2]
// Exports: openHexagonCampaignLearnMore

// Module 16657 (openHexagonCampaignLearnMore)
import HexagonCampaignConstants from "HexagonCampaignConstants" /* 5263 */;
import LinkingDefault from "Linking" /* 5947 */;
import size from "module_2" /* 2 */;

let closure_2 = HexagonCampaignConstants.HEXAGON_CAMPAIGN_LEARN_MORE_URL;
const result = size.fileFinishedImporting("modules/hexagon_campaign/native/openHexagonCampaignLearnMore.tsx");

export function openHexagonCampaignLearnMore() {
  const obj = LinkingDefault;
  obj.openURL(closure_2);
}
