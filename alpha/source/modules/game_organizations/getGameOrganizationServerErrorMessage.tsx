// Module ID: 21157
// Function ID: 21158
// Name: getGameOrganizationServerErrorMessage
// Dependencies: [6078, 2]
// Exports: default

// Module 21157 (getGameOrganizationServerErrorMessage)
import V6OrEarlierAPIError from "V6OrEarlierAPIError" /* 6078 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/game_organizations/getGameOrganizationServerErrorMessage.tsx");

export default function getGameOrganizationServerErrorMessage(code) {
  let anyErrorMessage = null;
  if (code instanceof V6OrEarlierAPIError.APIError) {
    anyErrorMessage = null;
    if (code.code > 0) {
      anyErrorMessage = code.getAnyErrorMessage();
    }
  }
  return anyErrorMessage;
};
