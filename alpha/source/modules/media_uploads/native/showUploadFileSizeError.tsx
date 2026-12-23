// Module ID: 10183
// Function ID: 10184
// Name: showUploadFileSizeError
// Dependencies: [1196, 1392, 1071, 5401, 1394, 2117, 10184, 5783, 10185, 10186, 6735, 10187, 6744, 10188, 1091, 7859, 1114, 10189, 3069, 6082, 6734, 5830, 2]
// Exports: default

// Module 10183 (showUploadFileSizeError)
import ConstantsIOS from "ConstantsIOS" /* 1091 */;
import intl5 from "intl" /* 1114 */;
import PremiumTypeUtils from "PremiumTypeUtils" /* 2117 */;
import _modDef3069 from "module_3069" /* 3069 */;
import MessageConstants from "MessageConstants" /* 5401 */;
import AppAnalyticsUtils from "AppAnalyticsUtils" /* 5783 */;
import AlertActionCreatorsDefault from "AlertActionCreators" /* 5830 */;
import FileSizeUtils from "FileSizeUtils" /* 6082 */;
import UploadUtils from "UploadUtils" /* 6734 */;
import NitroFileUploadExperiments from "NitroFileUploadExperiments" /* 6735 */;
import utils_UploadUtils from "utils/UploadUtils" /* 6744 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7859 */;
import logMessageSendFailure from "logMessageSendFailure" /* 10184 */;
import buildFileSizeLimitEventProperties2 from "buildFileSizeLimitEventProperties" /* 10185 */;
import getUploaderFileSizeMetrics from "getUploaderFileSizeMetrics" /* 10186 */;
import PremiumUpsellUtilsDefault from "PremiumUpsellUtils" /* 10188 */;
import PremiumFeatureUtils from "PremiumFeatureUtils" /* 10189 */;
import UnsyncedUserSettingsStore from "UnsyncedUserSettingsStore" /* 1196 */;
import UserStore from "UserStore" /* 1392 */;
import Constants from "Constants" /* 1071 */;
import PremiumConstants from "PremiumConstants" /* 1394 */;
import size from "module_2" /* 2 */;

let c9;
let hasOwnProperty;
let metroImportAll;
let metroRequire;
({ AnalyticEvents: hasOwnProperty, AnalyticsSections: metroRequire } = Constants);
const FileUploadErrorTypes = MessageConstants.FileUploadErrorTypes;
({ PremiumTypes: metroImportAll, PremiumUpsellTypes: c9 } = PremiumConstants);
let result = size.fileFinishedImporting("modules/media_uploads/native/showUploadFileSizeError.tsx");

export default function showUploadFileSizeError(arg0) {
  let ERROR_SOURCE_UNKNOWN;
  let analyticsLocations;
  let appEntryKey;
  let attachmentMimeTypes;
  let baseMaxSize;
  let errorReason;
  let file;
  let formatSize;
  let guildId;
  let items4;
  let maxSize;
  let obj8;
  let obj9;
  let tmp3Result12;
  let tmp3Result15;
  let tmp3Result18;
  ({ file, maxSize, analyticsLocations, errorReason } = arg0);
  let items;
  let items1;
  ({ baseMaxSize, guildId, appEntryKey } = arg0);
  const currentUser = UserStore.getCurrentUser();
  const obj = PremiumTypeUtils;
  const isPremiumExactlyResult = obj.isPremiumExactly(currentUser, metroImportAll.TIER_2);
  if (null != file.items) {
    const tmp3Result = logMessageSendFailure;
    attachmentMimeTypes = tmp3Result.getAttachmentMimeTypes(file.items);
  } else {
    attachmentMimeTypes = [];
  }
  items = [];
  items1 = [];
  if (null != file.items) {
    const items2 = file.items;
    const item = items2.forEach((postCompressionSize) => {
      let num = postCompressionSize.postCompressionSize;
      const push = items.push;
      if (num == null) {
        num = 0;
      }
      push(num);
      items1.push(postCompressionSize.preCompressionSize);
    });
  }
  const trackWithMetadata = AppAnalyticsUtils.trackWithMetadata;
  const FILE_SIZE_LIMIT_EXCEEDED = hasOwnProperty.FILE_SIZE_LIMIT_EXCEEDED;
  AppAnalyticsUtils;
  const obj2 = { guildId, channelId: tmp3Result12.getUploaderChannelId(file), userIndividualFileSizeLimit: baseMaxSize, numAttachments: file.attachmentsCount, preCompressionFileSizes: items1, preCompressionAggregateSize: file.totalPreCompressionSize, postCompressionFileSizes: items, postCompressionAggregateSize: file.totalPostCompressionSize, attachmentMimeTypes, errorType: ERROR_SOURCE_UNKNOWN };
  const buildFileSizeLimitEventProperties = buildFileSizeLimitEventProperties2.buildFileSizeLimitEventProperties;
  buildFileSizeLimitEventProperties2;
  ERROR_SOURCE_UNKNOWN = errorReason;
  tmp3Result12 = getUploaderFileSizeMetrics;
  const tmp8 = hasOwnProperty;
  if (errorReason == null) {
    ERROR_SOURCE_UNKNOWN = FileUploadErrorTypes.ERROR_SOURCE_UNKNOWN;
  }
  trackWithMetadata(FILE_SIZE_LIMIT_EXCEEDED, buildFileSizeLimitEventProperties(obj2));
  let num = 0;
  if (!isPremiumExactlyResult) {
    let applyResult = maxSize;
    if (null != file.items) {
      applyResult = maxSize;
      if (errorReason !== FileUploadErrorTypes.ERROR_SOURCE_UNKNOWN) {
        const _Math = Math;
        if (errorReason === tmp13.POSTCOMPRESSION_INDIVIDUAL_FILE_TOO_LARGE) {
          items1 = items;
        }
        const items3 = [];
        HermesBuiltin.arraySpread(items3, items1, 0);
        applyResult = HermesBuiltin.apply(max, items3, _Math);
      }
    }
    num = applyResult;
  }
  let tmp23 = isPremiumExactlyResult;
  if (!tmp23) {
    const tmp3Result13 = NitroFileUploadExperiments;
    tmp23 = num > tmp3Result13.getNitroFileUploadLimitBytes({ location: "native.showUploadFileSizeError" });
  }
  if (!tmp23) {
    tmp23 = tmp22;
  }
  if (!tmp23) {
    tmp23 = errorReason === tmp21.ERROR_SOURCE_UNKNOWN;
  }
  const trackWithMetadata2 = AppAnalyticsUtils.trackWithMetadata;
  const FILE_UPLOAD_ALERT_VIEWED = tmp8.FILE_UPLOAD_ALERT_VIEWED;
  AppAnalyticsUtils;
  const FileUploadAlertType = tmp3(10187).FileUploadAlertType;
  const obj3 = { alert_type: tmp23 ? FileUploadAlertType.OVER_MAX_SIZE : FileUploadAlertType.NITRO_UPSELL, num_attachments: file.attachmentsCount, total_attachment_size: file.currentSize, has_image: file.hasImage, has_video: file.hasVideo, is_premium: isPremiumExactlyResult, image_compression_quality: tmp3Result15.getImageCompressionQuality(), image_compression_setting_enabled: UnsyncedUserSettingsStore.dataSavingMode };
  tmp3Result15 = utils_UploadUtils;
  trackWithMetadata2(FILE_UPLOAD_ALERT_VIEWED, obj3);
  if (tmp23) {
    let stringResult;
    let stringResult1;
    if (errorReason === FileUploadErrorTypes.ERROR_SOURCE_UNKNOWN) {
      const intl2 = tmp3(1114).intl;
      stringResult = intl2.string(tmp3(1114).t.B3vFdU);
      const intl3 = tmp3(1114).intl;
      stringResult1 = intl3.string(tmp3(1114).t.zMEjJg);
    } else {
      let fxEKdS;
      const intl4 = tmp3(1114).intl;
      const stringResult2 = intl4.string(intl5.t["/tGlcj"]);
      const tmp3Result16 = PremiumFeatureUtils;
      if (tmp3Result16.hasEclairUploadLimit(currentUser, "native.showUploadFileSizeError")) {
        fxEKdS = _modDef3069["pWVgH/"];
      } else {
        fxEKdS = tmp3(1114).t.fxEKdS;
      }
      const intl = tmp3(1114).intl;
      const formatToPlainString = intl.formatToPlainString;
      if (errorReason === FileUploadErrorTypes.POSTCOMPRESSION_SUM_TOO_LARGE || errorReason === FileUploadErrorTypes.PRECOMPRESSION_SUM_TOO_LARGE) {
        const obj4 = { maxSize: formatSize(UploadUtils.MAX_TOTAL_ATTACHMENT_SIZE / FileSizeUtils.BYTE_IN_KB, { useKibibytes: true }) };
        const tUOJdH = tmp3(1114).t.tUOJdH;
        formatSize = FileSizeUtils.formatSize;
        FileSizeUtils;
        stringResult1 = formatToPlainString(tUOJdH, obj4);
      } else {
        const obj5 = { maxSize: tmp3Result18.formatSize(maxSize / FileSizeUtils.BYTE_IN_KB, { useKibibytes: true }) };
        tmp3Result18 = FileSizeUtils;
        stringResult1 = formatToPlainString(fxEKdS, obj5);
      }
      stringResult = stringResult2;
    }
    const obj6 = { title: stringResult, body: stringResult1 };
    const obj14 = AlertActionCreatorsDefault;
    obj14.show(obj6);
  } else {
    const obj7 = { initialUpsellKey: ConstantsIOS.UpsellTypes.UPLOAD, analyticsLocation: obj8, analyticsLocations: items4, analyticsProperties: obj9, largestFileSize: num, appEntryKey };
    const handleShowUpsellAlert = PremiumUpsellUtilsDefault.handleShowUpsellAlert;
    PremiumUpsellUtilsDefault;
    items4 = [];
    obj8 = { section: metroRequire.FILE_UPLOAD_POPOUT };
    const arraySpreadResult2 = HermesBuiltin.arraySpread(items4, analyticsLocations, 0);
    items4[arraySpreadResult2] = AnalyticsLocationDefault.FILE_UPLOAD_POPOUT;
    obj9 = { type: constants3.UPLOAD_ERROR_UPSELL };
    const result = handleShowUpsellAlert(obj7);
  }
};
