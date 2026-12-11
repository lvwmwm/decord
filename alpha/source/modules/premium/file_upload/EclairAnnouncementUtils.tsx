// Module ID: 19880
// Function ID: 19881
// Name: EclairAnnouncementUtils
// Dependencies: [1391, 5269, 5070, 5918, 19881, 1113, 3015, 2]
// Exports: dismissEclairAnnouncementAfterUpsellAction, getEclairAnnouncementCopy

// Module 19880 (EclairAnnouncementUtils)
import PremiumConstants from "PremiumConstants" /* 1391 */;
import _modDef3015 from "module_3015" /* 3015 */;
import dismissible_content from "dismissible_content" /* 5070 */;
import DismissibleContentUnsafeUtils from "DismissibleContentUnsafeUtils" /* 5269 */;
import FileSizeUtils from "FileSizeUtils" /* 5918 */;
import EclairAnnouncementVariant from "EclairAnnouncementVariant" /* 19881 */;
import size from "module_2" /* 2 */;

const MAX_ECLAIR_SIZE = PremiumConstants.MAX_ECLAIR_SIZE;
let result = size.fileFinishedImporting("modules/premium/file_upload/EclairAnnouncementUtils.tsx");

export function dismissEclairAnnouncementAfterUpsellAction() {
  const obj = DismissibleContentUnsafeUtils;
  const result = obj.UNSAFE_markDismissibleContentAsDismissed(dismissible_content.DismissibleContent.ECLAIR_ANNOUNCEMENT);
}
export function getEclairAnnouncementCopy(SUBSCRIBER) {
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let obj3;
  let obj4;
  let obj5;
  let obj6;
  const obj = FileSizeUtils;
  const formatSizeResult = obj.formatSize(MAX_ECLAIR_SIZE / 1024, { useKibibytes: true, useSpace: false });
  if (SUBSCRIBER === EclairAnnouncementVariant.EclairAnnouncementVariant.SUBSCRIBER) {
    const obj2 = { title: intl3.formatToPlainString(_modDef3015.BZm6pe, obj3), body: intl4.formatToPlainString(_modDef3015.IEqWmf, obj4) };
    intl3 = tmp(1113).intl;
    obj3 = { maxSize: formatSizeResult };
    intl4 = tmp(1113).intl;
    obj5 = obj2;
    obj4 = { maxSize: formatSizeResult };
  } else {
    obj5 = { title: intl.string(_modDef3015.p7a7oc), body: intl2.formatToPlainString(_modDef3015.Z8GK4c, obj6) };
    intl = tmp(1113).intl;
    intl2 = tmp(1113).intl;
    obj6 = { maxSize: formatSizeResult };
  }
  return obj5;
}
