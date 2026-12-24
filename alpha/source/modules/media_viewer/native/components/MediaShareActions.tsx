// Module ID: 9176
// Function ID: 9177
// Name: MediaShareActions
// Dependencies: [5, 19, 9177, 5250, 6333, 9207, 1071, 6728, 21, 563, 8853, 8877, 5834, 9111, 6018, 9208, 9107, 6115, 1114, 9211, 7868, 8156, 6113, 9219, 5965, 5547, 12573, 2128, 12558, 9214, 6136, 6134, 9281, 12876, 6130, 15164, 12055, 6971, 7876, 7878, 2]
// Exports: default

// Module 9176 (MediaShareActions)
import Fragment from "Fragment" /* 21 */;
import intl9 from "intl" /* 1114 */;
import asyncRequire from "asyncRequire" /* 2128 */;
import useChatLayout from "useChatLayout" /* 5547 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import transitionToChannel from "transitionToChannel" /* 5965 */;
import MediaFormatTesters from "MediaFormatTesters" /* 6018 */;
import ToastUtils from "ToastUtils" /* 6115 */;
import LinkIcon from "LinkIcon" /* 6130 */;
import CopyIcon from "CopyIcon" /* 6134 */;
import DownloadIcon from "DownloadIcon" /* 6136 */;
import ExplicitMediaRedactionConstants from "ExplicitMediaRedactionConstants" /* 6728 */;
import ImageWarningIcon from "ImageWarningIcon" /* 6971 */;
import ClipboardUtils from "ClipboardUtils" /* 7868 */;
import ActionSheet2 from "ActionSheet" /* 7876 */;
import ActionSheetRow2 from "ActionSheetRow" /* 7878 */;
import MaskedLinkUtils from "MaskedLinkUtils" /* 8156 */;
import MediaViewerAnalyticsManager from "MediaViewerAnalyticsManager" /* 9107 */;
import MediaSourceUtil from "MediaSourceUtil" /* 9111 */;
import showShareActionSheet from "showShareActionSheet" /* 9211 */;
import ForwardModalUtils from "ForwardModalUtils" /* 9219 */;
import ForwardingIconDefault from "ForwardingIcon" /* 9281 */;
import ChatArrowRightIcon from "ChatArrowRightIcon" /* 12055 */;
import ShareIcon from "ShareIcon" /* 12876 */;
import WindowLaunchIcon from "WindowLaunchIcon" /* 15164 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import ICYMIStore from "ICYMIStore" /* 9177 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import MessageStore from "MessageStore" /* 6333 */;
import MessagePreviewStore from "MessagePreviewStore" /* 9207 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

let c3;

let c10;
let c9;
let unpackModuleId;
function useMediaShareActions(source) {
  source = source.source;
  let disableDownload = source.disableDownload;
  let shareable = source.shareable;
  let stateFromStores;
  let action;
  let sourceURI;
  let callback1;
  let callback2;
  let uri;
  let callback3;
  let callback4;
  let callback5;
  let callback6;
  let callback7;
  let canForwardMessage;
  let videoSourceType;
  let mobileMediaViewerShareExperimentEnabled;
  let prop;
  const channelId = source.channelId;
  const messageId = source.messageId;
  let tmp = source;
  let tmp2 = shareable;
  let obj = source(shareable[9]);
  let items = [action, stateFromStores, sourceURI];
  let items1 = [channelId, messageId];
  stateFromStores = obj.useStateFromStores(items, () => {
    let tmp2 = null;
    if (null != channelId) {
      tmp2 = null;
      if (null != messageId) {
        let message = MessageStore.getMessage(tmp, tmp3);
        if (message == null) {
          message = MessagePreviewStore.getMessage(tmp3);
        }
        if (message == null) {
          message = ICYMIStore.getMessage(tmp3);
        }
        tmp2 = message;
      }
    }
    return tmp2;
  }, items1);
  let obj2 = source(shareable[10]);
  let result = obj2.shouldAgeVerifyForExplicitMedia();
  let obj3 = source(shareable[11]);
  const obscure = obj3.getAttachmentObscurityProps({ attachment: source, shouldObscureSpoiler: true, enabledContentHarmTypeFlags: 0, shouldAgeVerify: result }).obscure;
  let obj4 = messageId;
  const items2 = [source];
  action = messageId.useCallback(() => {
    const obj = ActionSheetActionCreatorsDefault;
    obj.hideActionSheet();
    if (null != source.videoURI) {
      const obj8 = { uri: source.videoURI, mediaType: unpackModuleId.VIDEO, contentType: null, fileSize: null };
      ({ contentType: obj3.contentType, size: obj3.fileSize } = source);
      const obj2 = MediaSourceUtil;
      const result = obj2.downloadMediaAssetWithContentType(obj8);
    } else if (null != source.sourceURI) {
      const obj4 = MediaFormatTesters;
      const result1 = obj4.urlMatchesFileExtension(tmp3.sourceURI, authStore);
      const obj9 = { uri: source.sourceURI, mediaType: result1 ? unpackModuleId.GIF : unpackModuleId.IMAGE, contentType: null, fileSize: null };
      ({ contentType: obj6.contentType, size: obj6.fileSize } = source);
      const obj5 = MediaSourceUtil;
      const result2 = obj5.downloadMediaAssetWithContentType(obj9);
    }
  }, items2);
  sourceURI = undefined;
  if (null == source.videoURI) {
    if (null == source.embedURI) {
      sourceURI = source.sourceURI;
    }
  }
  const items3 = [sourceURI];
  callback1 = obj4.useCallback(channelId(function*(arg0, value) {
    let c2;
    let closure_0;
    let obj6;
    let v1;
    if (c3 === 2) {
      c3 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        c3 = 2;
        if (0 === disableDownload) {
          if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            const obj5 = disableDownload(shareable[12]);
            obj5.hideActionSheet();
            if (null != sourceURI) {
              shareable = 1;
              disableDownload = 2;
              c3 = 1;
              const obj4 = { value: obj6.copyImageToClipboard(sourceURI), done: false };
              obj6 = tmp(shareable[15]);
              return obj4;
            }
          }
        } else if (1 === tmp4) {
          shareable = 0;
          const presentFailedToast = tmp(shareable[17]).presentFailedToast;
          const tmp16 = tmp(shareable[17]);
          const intl = tmp(shareable[18]).intl;
          presentFailedToast(intl.string(tmp(shareable[18]).t.PTPbjx));
          const MediaViewerAnalytics2 = tmp(shareable[16]).MediaViewerAnalytics;
          const obj7 = { url: closure_128_8, success: false };
          const result = MediaViewerAnalytics2.trackMediaViewerImageCopied(obj7);
        } else if (arg0 === 1) {
          c3 = 3;
          throw value;
        } else if (arg0 === 2) {
          shareable = 0;
          c3 = 3;
          const obj8 = { value, done: true };
          return obj8;
        } else {
          const obj = tmp(shareable[15]);
          obj.presentImageCopied();
          const MediaViewerAnalytics = tmp(shareable[16]).MediaViewerAnalytics;
          const obj9 = { url: closure_128_8, success: true };
          const result1 = MediaViewerAnalytics.trackMediaViewerImageCopied(obj9);
          shareable = 0;
        }
        c3 = 3;
        return { value: "JSON", done: null };
      } catch (tmp33) {
        if (0 === shareable) {
          c3 = 3;
          throw tmp33;
        } else {
          disableDownload = 1;
        }
      }
    }
  }), items3);
  const items4 = [source];
  callback2 = obj4.useCallback(() => {
    const obj = ActionSheetActionCreatorsDefault;
    obj.hideActionSheet();
    const obj2 = showShareActionSheet;
    const obj3 = { source };
    obj2.showShareActionSheet(obj3, callback1.MEDIA_VIEWER);
    const MediaViewerAnalytics = MediaViewerAnalyticsManager.MediaViewerAnalytics;
    const obj4 = { fileSize: source.size, mimeType: source.contentType };
    const result = MediaViewerAnalytics.trackMediaViewerShareButtonTapped(obj4);
  }, items4);
  uri = source.shareURI;
  if (uri == null) {
    uri = source.videoURI;
  }
  if (uri == null) {
    uri = source.sourceURI;
  }
  if (uri == null) {
    uri = source.uri;
  }
  const items5 = [uri];
  callback3 = obj4.useCallback(() => {
    const obj = ActionSheetActionCreatorsDefault;
    obj.hideActionSheet();
    const obj2 = ClipboardUtils;
    obj2.copy(uri);
    const obj3 = ToastUtils;
    obj3.presentLinkCopied();
    const MediaViewerAnalytics = MediaViewerAnalyticsManager.MediaViewerAnalytics;
    const obj4 = { href: uri, success: true };
    const result = MediaViewerAnalytics.trackMediaViewerLinkCopied(obj4);
  }, items5);
  const items6 = [source];
  callback4 = obj4.useCallback(() => {
    let obj = ActionSheetActionCreatorsDefault;
    obj.hideActionSheet();
    if (null != source.sourceURI) {
      const obj3 = {
        href: tmp3.sourceURI,
        onConfirm() {
            const obj = disableDownload(shareable[22]);
            obj.openURL(sourceURI.sourceURI);
          }
      };
      const obj2 = MaskedLinkUtils;
      obj2.handleClick(obj3);
    }
  }, items6);
  const items7 = [stateFromStores, source];
  callback5 = obj4.useCallback(() => {
    let items;
    let items1;
    let obj4;
    let obj7;
    const obj = ActionSheetActionCreatorsDefault;
    obj.hideActionSheet();
    if (null != stateFromStores) {
      if ("embed" !== source.accessoryType) {
        const attachmentId = tmp8.attachmentId;
        if (null != attachmentId) {
          const obj3 = { message: stateFromStores, source: "media-viewer", initialSelectedDestinations: "t", forwardOptions: obj4 };
          obj4 = { onlyAttachmentIds: items };
          items = [attachmentId];
          const obj5 = ForwardModalUtils;
          obj5.openForwardModal(obj3);
        }
      } else {
        const obj6 = { message: stateFromStores, source: "media-viewer", initialSelectedDestinations: "t", forwardOptions: obj7 };
        obj7 = { onlyEmbedIndices: items1 };
        items1 = [source.mediaIndex];
        const obj2 = ForwardModalUtils;
        obj2.openForwardModal(obj6);
      }
    }
  }, items7);
  const items8 = [source];
  callback6 = obj4.useCallback(() => {
    const obj = ActionSheetActionCreatorsDefault;
    obj.hideActionSheet();
    const tmp4 = null != ChannelStore.getChannel(source.channelId) && null != source.channelId && null != source.messageId;
    if (tmp4) {
      const transitionToMessage = transitionToChannel.transitionToMessage;
      ({ channelId, messageId } = source);
      transitionToChannel;
      const obj2 = useChatLayout;
      const isChatLockedOpen = obj2.getChatLayout().isChatLockedOpen;
      const obj3 = { navigationReplace: !isChatLockedOpen };
      transitionToMessage(channelId, messageId, obj3);
    }
  }, items8);
  const items9 = [source];
  callback7 = obj4.useCallback(() => {
    const obj = ActionSheetActionCreatorsDefault;
    obj.hideActionSheet();
    const attachmentId = source.attachmentId;
    const tmp2 = dependencyMap;
    const tmp5 = null != attachmentId && null != source.channelId && null != source.messageId;
    if (tmp5) {
      const obj2 = { messageId: null, channelId: null, attachmentId };
      ({ messageId: obj3.messageId, channelId: obj3.channelId } = source);
      const tmpResult = ActionSheetActionCreatorsDefault;
      tmpResult.openLazy(asyncRequire(12573, tmp2.paths), closure_12, obj2);
    }
  }, items9);
  let tmpResult = tmp(tmp2[28]);
  canForwardMessage = tmpResult.useCanForwardMessage(stateFromStores);
  if (canForwardMessage) {
    let tmp15 = null != source.attachmentId;
    if (!tmp15) {
      tmp15 = "embed" === source.accessoryType;
    }
    canForwardMessage = tmp15;
  }
  const tmpResult3 = tmp(tmp2[13]);
  videoSourceType = tmpResult3.getVideoSourceType(source);
  const tmpResult4 = tmp(tmp2[29]);
  mobileMediaViewerShareExperimentEnabled = tmpResult4.useMobileMediaViewerShareExperimentEnabled("mediaViewerCopyLink");
  if (null != sourceURI) {
    prop = tmp(tmp2[18]).t["S/xNKV"];
  } else if (null != source.videoURI) {
    prop = tmp(tmp2[18]).t.JVuuz3;
  } else {
    prop = tmp(tmp2[18]).t["R3BPH+"];
  }
  const items10 = [mobileMediaViewerShareExperimentEnabled, disableDownload, callback1, callback3, callback5, callback6, callback4, callback7, action, callback2, sourceURI, obscure, prop, shareable, canForwardMessage, videoSourceType, , , ];
  ({ channelId: arr11[16], messageId: arr11[17], disableDownload: arr11[18] } = source);
  return obj4.useMemo(() => {
    let intl;
    let intl2;
    let intl3;
    let intl4;
    let intl5;
    let intl6;
    let intl7;
    let intl8;
    disableDownload = true === disableDownload || videoSourceType === MediaSourceUtil.VideoSourceType.WEB_FILE_IFRAME || source.disableDownload;
    const items = [];
    if (!disableDownload) {
      const push = items.push;
      const obj = { IconComponent: DownloadIcon.DownloadIcon, label: intl.string(prop), action };
      intl = intl9.intl;
      push(obj);
      if (null != sourceURI) {
        const push2 = items.push;
        const obj2 = { IconComponent: CopyIcon.CopyIcon, label: intl2.string(intl9.t.tvUqWn), action: callback1 };
        intl2 = intl9.intl;
        push2(obj2);
      }
    }
    const tmp22 = canForwardMessage;
    if (tmp22) {
      const push3 = items.push;
      const obj3 = { IconComponent: ForwardingIconDefault, label: intl3.string(intl9.t.I3ltXO), action: callback5 };
      intl3 = intl9.intl;
      push3(obj3);
    }
    let tmp31 = shareable;
    if (tmp31) {
      const push4 = items.push;
      const obj4 = { IconComponent: ShareIcon.ShareIcon, label: intl4.string(intl9.t.RDE0Sc), action: callback2 };
      intl4 = intl9.intl;
      push4(obj4);
    }
    if (tmp31) {
      tmp31 = mobileMediaViewerShareExperimentEnabled;
    }
    if (tmp31) {
      const push5 = items.push;
      const obj5 = { IconComponent: LinkIcon.LinkIcon, label: intl5.string(intl9.t["92CPQ+"]), action: callback3 };
      intl5 = intl9.intl;
      push5(obj5);
    }
    const push6 = items.push;
    const obj6 = { IconComponent: WindowLaunchIcon.WindowLaunchIcon, label: intl6.string(intl9.t.q5jLJB), action: callback4 };
    intl6 = intl9.intl;
    push6(obj6);
    const tmp49 = null != source.channelId && null != source.messageId;
    if (tmp49) {
      const push7 = items.push;
      const obj7 = { IconComponent: ChatArrowRightIcon.ChatArrowRightIcon, label: intl7.string(intl9.t["+TSRGD"]), action: callback6 };
      intl7 = intl9.intl;
      push7(obj7);
    }
    const tmp58 = obscure;
    if (tmp58) {
      const push8 = items.push;
      const obj8 = { IconComponent: ImageWarningIcon.ImageWarningIcon, label: intl8.string(intl9.t.ZH7P2h), action: callback7 };
      intl8 = intl9.intl;
      push8(obj8);
    }
    return items;
  }, items10);
}
({ AnalyticsSections: c9, GIF_RE_IOS: c10, MediaType: unpackModuleId } = Constants);
let closure_12 = ExplicitMediaRedactionConstants.EXPLICIT_MEDIA_FALSE_POSITIVE_ACTION_SHEET_KEY;
const jsx = Fragment.jsx;
let result = size.fileFinishedImporting("modules/media_viewer/native/components/MediaShareActions.tsx");

export default function MediaShareActionSheet(source) {
  let obj = { source: source.source, disableDownload: source.disableDownload, shareable: source.shareable };
  const arr = useMediaShareActions(obj);
  const ActionSheet = ActionSheet2.ActionSheet;
  ({
    hasIcons: true,
    children: arr.map((IconComponent, index) => {
      const obj = { icon: null, onPress: null, label: null };
      const ActionSheetRow = ActionSheetRow2.ActionSheetRow;
      ({ action: obj.onPress, label: obj.label } = IconComponent);
      return <ActionSheetRow key={arg1} icon={null} onPress={null} label={null} />;
    })
  });
  const Group = ActionSheetRow2.ActionSheetRow.Group;
  return <ActionSheet>{null}</ActionSheet>;
};
export { useMediaShareActions };
