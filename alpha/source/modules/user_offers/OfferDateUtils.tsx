// Module ID: 6227
// Function ID: 6228
// Name: OfferDateUtils
// Dependencies: [2]
// Exports: parseOptionalOfferDate

// Module 6227 (OfferDateUtils)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_offers/OfferDateUtils.tsx");

export function parseOptionalOfferDate(acknowledgedAt) {
  let date = acknowledgedAt;
  if (null != acknowledgedAt) {
    const _Date = Date;
    const self = this;
    const self2 = this;
    date = new Date(acknowledgedAt);
  }
  return date;
}
