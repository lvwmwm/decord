// Module ID: 17023
// Function ID: 17024
// Name: openHexagonCampaignLearnMore
// Dependencies: [5324, 6015, 2]
// Exports: openHexagonCampaignLearnMore

// Module 17023 (openHexagonCampaignLearnMore)
import HexagonCampaignConstants from "HexagonCampaignConstants" /* 5324 */;
import LinkingDefault from "Linking" /* 6015 */;
import size from "module_2" /* 2 */;

let closure_2 = HexagonCampaignConstants.HEXAGON_CAMPAIGN_LEARN_MORE_URL;
const result = size.fileFinishedImporting("modules/hexagon_campaign/native/openHexagonCampaignLearnMore.tsx");

export function openHexagonCampaignLearnMore() {
  const obj = LinkingDefault;
  obj.openURL(closure_2);
}
