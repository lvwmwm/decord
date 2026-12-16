// Module ID: 16803
// Function ID: 16804
// Name: openHexagonCampaignLearnMore
// Dependencies: [5335, 6019, 2]
// Exports: openHexagonCampaignLearnMore

// Module 16803 (openHexagonCampaignLearnMore)
import HexagonCampaignConstants from "HexagonCampaignConstants" /* 5335 */;
import LinkingDefault from "Linking" /* 6019 */;
import size from "module_2" /* 2 */;

let closure_2 = HexagonCampaignConstants.HEXAGON_CAMPAIGN_LEARN_MORE_URL;
const result = size.fileFinishedImporting("modules/hexagon_campaign/native/openHexagonCampaignLearnMore.tsx");

export function openHexagonCampaignLearnMore() {
  const obj = LinkingDefault;
  obj.openURL(closure_2);
}
