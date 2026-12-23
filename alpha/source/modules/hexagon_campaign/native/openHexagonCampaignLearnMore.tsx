// Module ID: 17143
// Function ID: 17144
// Name: openHexagonCampaignLearnMore
// Dependencies: [5421, 6111, 2]
// Exports: openHexagonCampaignLearnMore

// Module 17143 (openHexagonCampaignLearnMore)
import HexagonCampaignConstants from "HexagonCampaignConstants" /* 5421 */;
import LinkingDefault from "Linking" /* 6111 */;
import size from "module_2" /* 2 */;

let closure_2 = HexagonCampaignConstants.HEXAGON_CAMPAIGN_LEARN_MORE_URL;
const result = size.fileFinishedImporting("modules/hexagon_campaign/native/openHexagonCampaignLearnMore.tsx");

export function openHexagonCampaignLearnMore() {
  const obj = LinkingDefault;
  obj.openURL(closure_2);
}
