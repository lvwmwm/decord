// Module ID: 20223
// Function ID: 20224
// Name: EclairAnnouncementUtils
// Dependencies: [1393, 7858, 5163, 6014, 20224, 1114, 3036, 2]
// Exports: dismissEclairAnnouncementAfterUpsellAction, getEclairAnnouncementCopy

// Module 20223 (EclairAnnouncementUtils)
import PremiumConstants from "PremiumConstants" /* 1393 */;
import _modDef3036 from "module_3036" /* 3036 */;
import dismissible_content from "dismissible_content" /* 5163 */;
import FileSizeUtils from "FileSizeUtils" /* 6014 */;
import DismissibleContentUnsafeUtils from "DismissibleContentUnsafeUtils" /* 7858 */;
import EclairAnnouncementVariant from "EclairAnnouncementVariant" /* 20224 */;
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
    const obj2 = { title: intl3.formatToPlainString(_modDef3036.BZm6pe, obj3), body: intl4.formatToPlainString(_modDef3036.IEqWmf, obj4) };
    intl3 = tmp(1114).intl;
    obj3 = { maxSize: formatSizeResult };
    intl4 = tmp(1114).intl;
    obj5 = obj2;
    obj4 = { maxSize: formatSizeResult };
  } else {
    obj5 = { title: intl.string(_modDef3036.p7a7oc), body: intl2.formatToPlainString(_modDef3036.Z8GK4c, obj6) };
    intl = tmp(1114).intl;
    intl2 = tmp(1114).intl;
    obj6 = { maxSize: formatSizeResult };
  }
  return obj5;
}
