// Module ID: 16160
// Function ID: 16161
// Name: openHexagonCampaignLearnMore
// Dependencies: [5126, 5780, 2]
// Exports: openHexagonCampaignLearnMore

// Module 16160 (openHexagonCampaignLearnMore)
import HexagonCampaignConstants from "HexagonCampaignConstants" /* 5126 */;
import LinkingDefault from "Linking" /* 5780 */;
import size from "module_2" /* 2 */;

let closure_2 = HexagonCampaignConstants.HEXAGON_CAMPAIGN_LEARN_MORE_URL;
const result = size.fileFinishedImporting("modules/hexagon_campaign/native/openHexagonCampaignLearnMore.tsx");

export function openHexagonCampaignLearnMore() {
  const obj = LinkingDefault;
  obj.openURL(closure_2);
}
