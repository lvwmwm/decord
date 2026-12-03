// Module ID: 16364
// Function ID: 16365
// Name: openHexagonCampaignLearnMore
// Dependencies: [5179, 5858, 2]
// Exports: openHexagonCampaignLearnMore

// Module 16364 (openHexagonCampaignLearnMore)
import HexagonCampaignConstants from "HexagonCampaignConstants" /* 5179 */;
import LinkingDefault from "Linking" /* 5858 */;
import size from "module_2" /* 2 */;

let closure_2 = HexagonCampaignConstants.HEXAGON_CAMPAIGN_LEARN_MORE_URL;
const result = size.fileFinishedImporting("modules/hexagon_campaign/native/openHexagonCampaignLearnMore.tsx");

export function openHexagonCampaignLearnMore() {
  const obj = LinkingDefault;
  obj.openURL(closure_2);
}
