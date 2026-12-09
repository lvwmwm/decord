// Module ID: 14821
// Function ID: 14822
// Name: transformMessageAttachments
// Dependencies: [8370, 1071, 1407, 11514, 5817, 8624, 5819, 1381, 8623, 1113, 12088, 8646, 8869, 6540, 8644, 2]
// Exports: default

// Module 14821 (transformMessageAttachments)
import Constants from "Constants" /* 1071 */;
import intl8 from "intl" /* 1113 */;
import PlatformUtils from "PlatformUtils" /* 1381 */;
import FlagUtils from "FlagUtils" /* 1407 */;
import MediaFormatTesters from "MediaFormatTesters" /* 5817 */;
import MediaFormatParamUtils from "MediaFormatParamUtils" /* 5819 */;
import _modDef6540 from "module_6540" /* 6540 */;
import RowGeneratorConstants from "RowGeneratorConstants" /* 8370 */;
import sanitizeMediaDimension3 from "sanitizeMediaDimension" /* 8623 */;
import RowGeneratorUtilsDefault from "RowGeneratorUtils" /* 8624 */;
import ExplicitMediaUtils from "ExplicitMediaUtils" /* 8644 */;
import SuspiciousDownloadUtils from "SuspiciousDownloadUtils" /* 8646 */;
import getDisplayFilenameDefault from "getDisplayFilename" /* 8869 */;
import MediaPlaybackFacts from "MediaPlaybackFacts" /* 11514 */;
import PlaintextFilePreviewHelpers from "PlaintextFilePreviewHelpers" /* 12088 */;
import size from "module_2" /* 2 */;

const AttachmentType = RowGeneratorConstants.AttachmentType;
const MessageAttachmentFlags = Constants.MessageAttachmentFlags;
let result = size.fileFinishedImporting("modules/messages/native/renderer/transformMessageAttachments.tsx");

export default function transformMessageAttachments(arg0) {
  let attachments;
  let backgroundColor;
  let closure_5;
  let closure_6;
  let closure_7;
  let closure_8;
  let closure_9;
  let constants;
  let enabledContentHarmTypeFlags;
  let shouldAgeVerify;
  let shouldObscureSpoiler;
  let showDescription;
  ({ attachments, uploadAttachments: require, shouldInlineAttachmentMedia: importDefault, gifAutoPlay: dependencyMap, viewImageDescriptions: AttachmentType, useReducedMotion: MessageAttachmentFlags, shouldObscureSpoiler: closure_5, themedBackgroundColor: closure_6, enabledContentHarmTypeFlags: closure_7, shouldAgeVerify: closure_8, colors: closure_9 } = arg0);
  const found = attachments.filter((flags) => {
    let tmp = null == flags.flags;
    if (!tmp) {
      const obj = FlagUtils;
      tmp = !obj.hasFlag(flags.flags, MessageAttachmentFlags.IS_THUMBNAIL);
    }
    return tmp;
  });
  return found.map((attachment, index) => {
    let AUDIO;
    let description;
    let duration_secs;
    let filename;
    let flags;
    let height;
    let id;
    let imageSrc;
    let intl;
    let intl5;
    let obj13;
    let placeholder;
    let placeholder_version;
    let proxy_url;
    let size2;
    let str6;
    let string2Result;
    let stringResult;
    let stringResult1;
    let stringResult2;
    let tmp18;
    let tmp37;
    let uploaderId;
    let uploaderItemId;
    let url;
    let waveform;
    let width;
    ({ proxy_url, url, filename, width, height, flags } = attachment);
    ({ size, description, duration_secs, waveform, id, placeholder, placeholder_version } = attachment);
    const obj = MediaPlaybackFacts;
    const result = obj.rememberMediaPlaybackFacts(attachment);
    const obj2 = MediaFormatTesters;
    const isImageFileResult = obj2.isImageFile(filename);
    const obj3 = MediaFormatTesters;
    const isAudioFileResult = obj3.isAudioFile(filename);
    const obj4 = MediaFormatTesters;
    const isVideoFileResult = obj4.isVideoFile(filename);
    let tmp8 = isImageFileResult;
    const obj5 = MediaFormatTesters;
    const isWebPlayerVideoFileResult = obj5.isWebPlayerVideoFile(filename);
    if (!isImageFileResult) {
      tmp8 = isVideoFileResult;
    }
    const tmp9 = null != require && index < require.length;
    if (tmp9) {
      size2 = arr[index];
    }
    let num = flags;
    const hasFlag = FlagUtils.hasFlag;
    FlagUtils;
    if (flags == null) {
      num = 0;
    }
    const hasFlagResult = hasFlag(num, MessageAttachmentFlags.IS_ANIMATED);
    MediaFormatTesters;
    const tmp11 = MessageAttachmentFlags;
    if (isImageFileResult) {
      if (null != width) {
        if (null != height) {
          const obj7 = RowGeneratorUtilsDefault;
          imageSrc = obj7.getImageSrc(proxy_url, width, height, !dependencyMap, hasFlagResult);
        }
        let str4 = "default";
        const tmpResult11 = PlatformUtils;
        if (tmpResult11.isAndroid()) {
          str4 = "default";
          if (isVideoFileResult) {
            str4 = "cronet";
          }
        }
        let width2 = width;
        if (null != size2) {
          width2 = width;
          if (size2.width > 0) {
            width2 = size2.width;
          }
        }
        let height2 = height;
        if (null != size2) {
          height2 = height;
          if (size2.height > 0) {
            height2 = size2.height;
          }
        }
        let num4 = 0;
        const sanitizeMediaDimension = sanitizeMediaDimension3.sanitizeMediaDimension;
        sanitizeMediaDimension3;
        if (importDefault) {
          num4 = 0;
          if (tmp8) {
            num4 = 0;
            if (null != width2) {
              num4 = width2;
            }
          }
        }
        const result1 = sanitizeMediaDimension(num4);
        let num5 = 0;
        const sanitizeMediaDimension2 = sanitizeMediaDimension3.sanitizeMediaDimension;
        sanitizeMediaDimension3;
        if (importDefault) {
          num5 = 0;
          if (tmp8) {
            num5 = 0;
            if (null != height2) {
              num5 = height2;
            }
          }
        }
        const result2 = sanitizeMediaDimension2(num5);
        const hasFlag2 = FlagUtils.hasFlag;
        FlagUtils;
        if (flags == null) {
          flags = 0;
        }
        let tmp34;
        if (hasFlag2(flags, tmp11.IS_CLIP)) {
          const obj6 = { attachmentTagText: intl.string(intl8.t.gESDiU), attachmentTagIconType: "clip", attachmentTagBackgroundColor: null, attachmentTagTextColor: null };
          intl = tmp(1113).intl;
          ({ clipTagBackgroundColor: obj9.attachmentTagBackgroundColor, clipTagTextColor: obj9.attachmentTagTextColor } = closure_9);
          tmp34 = obj6;
        }
        let localUri = imageSrc;
        if (null != size2) {
          localUri = imageSrc;
          if (null != size2.localUri) {
            localUri = imageSrc;
            if (tmp8) {
              localUri = imageSrc;
              if (importDefault) {
                localUri = size2.localUri;
              }
            }
          }
        }
        let result3 = !isImageFileResult && !isVideoFileResult && !isAudioFileResult && null == size2 && null != localUri && "" !== localUri;
        if (result3) {
          const tmpResult15 = PlaintextFilePreviewHelpers;
          result3 = tmpResult15.isPlaintextPreviewableFile(filename);
        }
        const size1 = { url: localUri, isSuspiciousDownload: tmp37, textPreviewLabel: stringResult, textPreviewHint: stringResult1, videoUrl: tmp18, filename: getDisplayFilenameDefault(attachment), size: obj13.filesize(size), description, alt: str6.toUpperCase(), altTextHint: intl5.string(intl8.t.fSiQ3A), showDescription: AttachmentType, durationSecs: duration_secs, waveform, width: result1, height: result2, hint: stringResult2, role: string2Result, attachmentType: AUDIO, id, isAnimated: !MessageAttachmentFlags, uploaderId, uploaderItemId, backgroundColor, placeholder, placeholderVersion: placeholder_version, mediaViewerBufferForPlaybackMs: 1000, mediaViewerBufferForPlaybackAfterRebufferMs: 1000, mediaViewerMinBufferMs: 20000, mediaViewerMaxBufferMs: 20000, mediaViewerEnableDecoderFallback: false, mediaViewerEnableAsyncBufferQueueing: true, mediaViewerHttpEngine: str4, srcIsAnimated: hasFlagResult, inlinePlaybackDisabled: isWebPlayerVideoFileResult };
        tmp37 = null != localUri;
        if (tmp37) {
          const tmpResult16 = SuspiciousDownloadUtils;
          tmp37 = null != tmpResult16.isSuspiciousDownload(localUri);
        }
        stringResult = undefined;
        if (result3) {
          const intl2 = tmp(1113).intl;
          stringResult = intl2.string(tmp(1113).t["HO/oXl"]);
        }
        stringResult1 = undefined;
        if (result3) {
          const intl3 = tmp(1113).intl;
          stringResult1 = intl3.string(tmp(1113).t["0PQYk3"]);
        }
        obj13 = _modDef6540;
        const intl4 = tmp(1113).intl;
        str6 = intl4.string(intl8.t.jCV1Tz);
        intl5 = tmp(1113).intl;
        const intl6 = tmp(1113).intl;
        const string = intl6.string;
        const t = tmp(1113).t;
        if (isVideoFileResult) {
          stringResult2 = string(t["BEWw/7"]);
        } else {
          stringResult2 = string(t.IPzNKE);
        }
        const intl7 = tmp(1113).intl;
        const string2 = intl7.string;
        const t2 = tmp(1113).t;
        if (isVideoFileResult) {
          string2Result = string2(t2["/SCpvi"]);
        } else if (tmp14) {
          string2Result = string2(t2.OBp3V3);
        } else {
          string2Result = string2(t2.fKyfca);
        }
        if (isImageFileResult) {
          AUDIO = tmp44.IMAGE;
        } else if (isVideoFileResult) {
          AUDIO = tmp44.VIDEO;
        } else if (isAudioFileResult) {
          AUDIO = tmp44.AUDIO;
        } else {
          AUDIO = result3 ? tmp44.PLAINTEXT : tmp44.OTHER;
        }
        uploaderId = undefined;
        if (size2 != null) {
          uploaderId = size2.uploaderId;
        }
        uploaderItemId = undefined;
        if (size2 != null) {
          uploaderItemId = size2.uploaderItemId;
        }
        const obj8 = { attachment, shouldObscureSpoiler, enabledContentHarmTypeFlags, shouldAgeVerify };
        const tmpResult17 = ExplicitMediaUtils;
        const merged = Object.assign(tmpResult17.getAttachmentObscurityProps(obj8));
        const merged1 = Object.assign(tmp34);
        return size1;
      }
    }
    let tmp15 = isVideoFileResult;
    if (tmp15) {
      tmp15 = importDefault || null != size2;
    }
    imageSrc = url;
    if (tmp15) {
      let withMediaFormatResult = url;
      if (null != proxy_url) {
        const tmpResult18 = MediaFormatParamUtils;
        withMediaFormatResult = tmpResult18.withMediaFormat(proxy_url, "webp");
      }
      let tmp20 = url;
      if (null != proxy_url) {
        tmp20 = url;
        if ("" !== proxy_url) {
          tmp20 = proxy_url;
        }
      }
      imageSrc = withMediaFormatResult;
      tmp18 = tmp20;
    }
  });
};
