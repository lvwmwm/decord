// Module ID: 16432
// Function ID: 16433
// Name: openHexagonCampaignLearnMore
// Dependencies: [5243, 5922, 2]
// Exports: openHexagonCampaignLearnMore

// Module 16432 (openHexagonCampaignLearnMore)
import HexagonCampaignConstants from "HexagonCampaignConstants" /* 5243 */;
import LinkingDefault from "Linking" /* 5922 */;
import size from "module_2" /* 2 */;

let closure_2 = HexagonCampaignConstants.HEXAGON_CAMPAIGN_LEARN_MORE_URL;
const result = size.fileFinishedImporting("modules/hexagon_campaign/native/openHexagonCampaignLearnMore.tsx");

export function openHexagonCampaignLearnMore() {
  const obj = LinkingDefault;
  obj.openURL(closure_2);
}
