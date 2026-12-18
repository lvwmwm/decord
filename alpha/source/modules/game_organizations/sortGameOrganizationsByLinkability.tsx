// Module ID: 21035
// Function ID: 21036
// Name: sortGameOrganizationsByLinkability
// Dependencies: [21034, 2]
// Exports: default

// Module 21035 (sortGameOrganizationsByLinkability)
import getGameOrganizationNotLinkableReasonDefault from "getGameOrganizationNotLinkableReason" /* 21034 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/game_organizations/sortGameOrganizationsByLinkability.tsx");

export default function sortGameOrganizationsByLinkability(arg0) {
  const items = [];
  const items1 = [];
  const iter = arg0[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp2 = nextResult;
    let arr3 = items1;
    if (null == getGameOrganizationNotLinkableReasonDefault(nextResult)) {
      arr3 = items;
    }
    let arr = arr3.push(tmp2);
    continue;
  }
  const items2 = [...items1];
  return items2;
};
