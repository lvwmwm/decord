// Module ID: 16504
// Function ID: 16505
// Name: openHexagonCampaignLearnMore
// Dependencies: [5211, 5895, 2]
// Exports: openHexagonCampaignLearnMore

// Module 16504 (openHexagonCampaignLearnMore)
import HexagonCampaignConstants from "HexagonCampaignConstants" /* 5211 */;
import LinkingDefault from "Linking" /* 5895 */;
import size from "module_2" /* 2 */;

let closure_2 = HexagonCampaignConstants.HEXAGON_CAMPAIGN_LEARN_MORE_URL;
const result = size.fileFinishedImporting("modules/hexagon_campaign/native/openHexagonCampaignLearnMore.tsx");

export function openHexagonCampaignLearnMore() {
  const obj = LinkingDefault;
  obj.openURL(closure_2);
}
