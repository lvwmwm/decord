// Module ID: 16555
// Function ID: 16556
// Name: openHexagonCampaignLearnMore
// Dependencies: [5213, 5898, 2]
// Exports: openHexagonCampaignLearnMore

// Module 16555 (openHexagonCampaignLearnMore)
import HexagonCampaignConstants from "HexagonCampaignConstants" /* 5213 */;
import LinkingDefault from "Linking" /* 5898 */;
import size from "module_2" /* 2 */;

let closure_2 = HexagonCampaignConstants.HEXAGON_CAMPAIGN_LEARN_MORE_URL;
const result = size.fileFinishedImporting("modules/hexagon_campaign/native/openHexagonCampaignLearnMore.tsx");

export function openHexagonCampaignLearnMore() {
  const obj = LinkingDefault;
  obj.openURL(closure_2);
}
