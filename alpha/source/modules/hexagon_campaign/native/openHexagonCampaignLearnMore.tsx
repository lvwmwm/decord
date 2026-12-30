// Module ID: 17275
// Function ID: 17276
// Name: openHexagonCampaignLearnMore
// Dependencies: [5423, 6114, 2]
// Exports: openHexagonCampaignLearnMore

// Module 17275 (openHexagonCampaignLearnMore)
import HexagonCampaignConstants from "HexagonCampaignConstants" /* 5423 */;
import LinkingDefault from "Linking" /* 6114 */;
import size from "module_2" /* 2 */;

let closure_2 = HexagonCampaignConstants.HEXAGON_CAMPAIGN_LEARN_MORE_URL;
const result = size.fileFinishedImporting("modules/hexagon_campaign/native/openHexagonCampaignLearnMore.tsx");

export function openHexagonCampaignLearnMore() {
  const obj = LinkingDefault;
  obj.openURL(closure_2);
}
