// Module ID: 16567
// Function ID: 16568
// Name: openHexagonCampaignLearnMore
// Dependencies: [5214, 5899, 2]
// Exports: openHexagonCampaignLearnMore

// Module 16567 (openHexagonCampaignLearnMore)
import HexagonCampaignConstants from "HexagonCampaignConstants" /* 5214 */;
import LinkingDefault from "Linking" /* 5899 */;
import size from "module_2" /* 2 */;

let closure_2 = HexagonCampaignConstants.HEXAGON_CAMPAIGN_LEARN_MORE_URL;
const result = size.fileFinishedImporting("modules/hexagon_campaign/native/openHexagonCampaignLearnMore.tsx");

export function openHexagonCampaignLearnMore() {
  const obj = LinkingDefault;
  obj.openURL(closure_2);
}
