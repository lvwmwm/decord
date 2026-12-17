// Module ID: 16842
// Function ID: 16843
// Name: openHexagonCampaignLearnMore
// Dependencies: [5340, 6034, 2]
// Exports: openHexagonCampaignLearnMore

// Module 16842 (openHexagonCampaignLearnMore)
import HexagonCampaignConstants from "HexagonCampaignConstants" /* 5340 */;
import LinkingDefault from "Linking" /* 6034 */;
import size from "module_2" /* 2 */;

let closure_2 = HexagonCampaignConstants.HEXAGON_CAMPAIGN_LEARN_MORE_URL;
const result = size.fileFinishedImporting("modules/hexagon_campaign/native/openHexagonCampaignLearnMore.tsx");

export function openHexagonCampaignLearnMore() {
  const obj = LinkingDefault;
  obj.openURL(closure_2);
}
