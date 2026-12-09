// Module ID: 16611
// Function ID: 16612
// Name: openHexagonCampaignLearnMore
// Dependencies: [5229, 5913, 2]
// Exports: openHexagonCampaignLearnMore

// Module 16611 (openHexagonCampaignLearnMore)
import HexagonCampaignConstants from "HexagonCampaignConstants" /* 5229 */;
import LinkingDefault from "Linking" /* 5913 */;
import size from "module_2" /* 2 */;

let closure_2 = HexagonCampaignConstants.HEXAGON_CAMPAIGN_LEARN_MORE_URL;
const result = size.fileFinishedImporting("modules/hexagon_campaign/native/openHexagonCampaignLearnMore.tsx");

export function openHexagonCampaignLearnMore() {
  const obj = LinkingDefault;
  obj.openURL(closure_2);
}
