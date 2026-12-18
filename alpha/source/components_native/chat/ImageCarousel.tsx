// Module ID: 11596
// Function ID: 11597
// Name: ImageCarousel
// Dependencies: [19, 17, 8377, 8384, 11597, 21, 5327, 575, 1661, 5881, 1189, 5866, 504, 11598, 11603, 38, 6665, 1114, 11642, 10884, 5855, 8068, 7081, 6961, 11146, 7416, 1502, 10093, 11604, 6664, 2]

// Module 11596 (ImageCarousel)
import _modDef38 from "module_38" /* 38 */;
import nativeDefault from "native" /* 575 */;
import intl5 from "intl" /* 1114 */;
import native from "native" /* 1189 */;
import useWindowDimensions from "useWindowDimensions" /* 1502 */;
import _mod1661 from "module_1661" /* 1661 */;
import spring_spring from "spring/spring" /* 5866 */;
import timing_timing from "timing/timing" /* 5881 */;
import Upload from "Upload" /* 6664 */;
import UploadPlatform from "UploadPlatform" /* 6665 */;
import Pressables from "Pressables" /* 6961 */;
import EyeIcon from "EyeIcon" /* 7081 */;
import AssetRegistryDefault from "AssetRegistry" /* 7416 */;
import PlayIcon from "PlayIcon" /* 8068 */;
import DraftStore from "DraftStore" /* 8377 */;
import UploadAttachmentActionCreatorsDefault from "UploadAttachmentActionCreators" /* 10093 */;
import AttachmentPreviewDefault from "AttachmentPreview" /* 11146 */;
import showUploadPreviewActionSheetDefault from "showUploadPreviewActionSheet" /* 11598 */;
import trackMediaDraftActionsOpened from "trackMediaDraftActionsOpened" /* 11603 */;
import MediaKeyboardUtils from "MediaKeyboardUtils" /* 11604 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 11642 */;
import react_mod from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import UploadAttachmentStore from "UploadAttachmentStore" /* 8384 */;
import ImageCarouselConstants from "ImageCarouselConstants" /* 11597 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5327 */;
import size_mod from "module_2" /* 2 */;

const _modDef1661 = _mod1661;
let current;

let StyleSheet;
let closure_12;
let closure_4;
let hasOwnProperty;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let obj8;
let rect;
let rect1;
let size;
let unpackModuleId;
function useTileEntranceAnimatedStyle(itemKey) {
  let tmp4;
  let tmp5;
  let tmp6;
  let tmp7;
  let tmp8;
  let obj = _mod1661;
  const sharedValue = obj.useSharedValue(0);
  let items = [sharedValue, itemKey];
  const effect = react.useEffect(() => {
    const result = sharedValue.set(1);
  }, items);
  const items1 = [closure_14, , , , ];
  const useAnimatedStyle = _mod1661.useAnimatedStyle;
  _mod1661;
  items1[1] = timing_timing.withTiming;
  items1[2] = sharedValue;
  items1[3] = native.STANDARD_EASING;
  items1[4] = spring_spring.withSpring;
  let c0;
  let c1;
  let c2;
  let c3;
  [tmp4, tmp5, tmp6, tmp7, tmp8] = items1;
  class ImageCarouselTsx1 {
    constructor() {
      let items;
      let obj2;
      const obj = { opacity: _undefined(_undefined2.get(), obj2, "respect-motion-settings"), transform: items };
      obj2 = { duration: 300, easing };
      items = [{ scale: _undefined3(_undefined2.get(), { stiffness: 80, damping: 6, mass: 0.3 }, "respect-motion-settings") }];
      ({ scale: _undefined3(_undefined2.get(), { stiffness: 80, damping: 6, mass: 0.3 }, "respect-motion-settings") });
      return obj;
    }
  }
  const items2 = [tmp5, tmp6, tmp7, tmp8];
  ImageCarouselTsx1.__closure = items2;
  ImageCarouselTsx1.__workletHash = 15302288183822;
  ImageCarouselTsx1.__initData = tmp4;
  return useAnimatedStyle(ImageCarouselTsx1);
}
function Tile(onEdit) {
  let callback;
  onEdit = onEdit.onEdit;
  const onRemove = onEdit.onRemove;
  const channelId = onEdit.channelId;
  let flag = onEdit.highlightThumbnails;
  if (flag === undefined) {
    flag = false;
  }
  let upload = onEdit.upload;
  let obj = onEdit(channelId[12]);
  const items = [UploadAttachmentStore];
  const items1 = [channelId, onRemove, onEdit, upload];
  const stateFromStores = obj.useStateFromStores(items, () => {
    upload = UploadAttachmentStore.getUpload(channelId, upload.id, DraftType.ChannelMessage);
    let flag;
    if (upload != null) {
      flag = upload.spoiler;
    }
    if (flag == null) {
      flag = false;
    }
    return flag;
  });
  const obj2 = {
    upload,
    spoiler: stateFromStores,
    highlightThumbnails: flag,
    onPress: callback,
    onRemove() {
      return onRemove(upload.id);
    }
  };
  const tmp2 = closure_11;
  const tmp3 = UploadAttachmentTile;
  if (upload.isImage) {
    callback = upload.useCallback(() => {
      let id;
      const obj = {
        type: "channel",
        source: trackMediaDraftActionsOpened.MediaDraftActionsSource.DRAFT_ATTACHMENT,
        channelId,
        onRemove,
        onEdit(arg0) {
          return onEdit(id.id, arg0);
        },
        upload
      };
      const tmp = showUploadPreviewActionSheetDefault;
      tmp(obj);
    }, items1);
  }
  return tmp2(tmp3, obj2);
}
class UploadAttachmentTile {
  constructor(highlightThumbnails) {
    let FxKgb3;
    let Icon;
    let MJHFt9;
    let description;
    let formatToPlainString;
    let formatToPlainString2;
    let intl2;
    let intl4;
    let isThumbnail;
    let isVideo;
    let item;
    let items;
    let items1;
    let obj3;
    let onPress;
    let onRemove;
    let spoiler;
    let str;
    let str2;
    let upload;
    ({ upload, spoiler } = highlightThumbnails);
    if (spoiler === undefined) {
      spoiler = upload.spoiler;
    }
    let flag = highlightThumbnails.highlightThumbnails;
    if (flag === undefined) {
      flag = false;
    }
    ({ onPress, onRemove } = highlightThumbnails);
    const tmp = closure_13();
    ({ description, item, isVideo, isThumbnail } = upload);
    const isImage = upload.isImage;
    const tmp4 = _modDef38;
    tmp4(item.platform === UploadPlatform.UploadPlatform.REACT_NATIVE, "Upload must be a React Native upload item.");
    let uri = item.id;
    const tmp8 = ImageCarouselTile;
    if (uri == null) {
      uri = item.uri;
    }
    const obj = { itemKey: uri, uri: item.uri, fileName: item.filename, isImage, isVideo, isHighlighted: flag, accessibilityLabel: formatToPlainString(MJHFt9, { name: str }), accessibilityHint: intl2.string(intl5.t.QtJ1c5), removeAccessibilityLabel: formatToPlainString2(FxKgb3, { name: str2 }), onPress, onRemove, children: items };
    if (flag) {
      flag = true === isThumbnail;
    }
    const intl = tmp5(1114).intl;
    formatToPlainString = intl.formatToPlainString;
    str = item.filename;
    MJHFt9 = tmp5(1114).t.MJHFt9;
    if (str == null) {
      str = "";
    }
    intl2 = tmp5(1114).intl;
    const intl3 = tmp5(1114).intl;
    formatToPlainString2 = intl3.formatToPlainString;
    str2 = item.filename;
    FxKgb3 = tmp5(1114).t.FxKgb3;
    if (str2 == null) {
      str2 = "";
    }
    let tmp9 = null;
    if (isThumbnail) {
      const obj2 = { style: tmp.footerRightContainer, children: unpackModuleId(Icon, obj3) };
      obj3 = { source: AssetRegistryDefault2, size: native.Icon.Sizes.SMALL_14 };
      Icon = tmp5(1189).Icon;
      tmp9 = unpackModuleId(React3, obj2);
    }
    items = [tmp9, ];
    let tmp13 = null;
    const obj4 = { style: tmp.decorationsContainer, children: items1 };
    if (spoiler) {
      const obj5 = { style: tmp.spoilerOverlay };
      tmp13 = unpackModuleId(tmp2(10884), obj5);
    }
    items1 = [tmp13, , ];
    let tmp15 = null;
    if (null != description) {
      let length;
      if (description != null) {
        length = description.length;
      }
      tmp15 = null;
      if (length > 0) {
        const obj6 = { variant: "body-xs/medium", color: "text-overlay-light", allowFontScaling: false, style: tmp.altTagText, children: intl4.string(intl5.t.QEW81z) };
        const Text = tmp5(5855).Text;
        intl4 = tmp5(1114).intl;
        tmp15 = unpackModuleId(Text, obj6);
      }
    }
    const items2 = [tmp15, ];
    let tmp18 = null;
    if (isVideo) {
      const obj7 = { style: tmp.iconContainer, children: unpackModuleId(PlayIcon.PlayIcon, { size: "xxs", color: "white" }) };
      tmp18 = unpackModuleId(tmp12, obj7);
    }
    items2[1] = tmp18;
    items1[1] = authStore2(React3, { children: items2 });
    let tmp20 = null;
    if (spoiler) {
      const obj8 = { style: tmp.iconContainer, children: unpackModuleId(EyeIcon.EyeIcon, { size: "xxs", color: "white" }) };
      tmp20 = unpackModuleId(tmp12, obj8);
    }
    items1[2] = tmp20;
    items[1] = authStore2(React3, obj4);
    return authStore2(tmp8, obj);
  }
}
class ImageCarouselTile {
  constructor(arg0) {
    let Icon;
    let View;
    let View2;
    let accessibilityHint;
    let accessibilityLabel;
    let children;
    let diff;
    let fileName;
    let intl;
    let isHighlighted;
    let isImage;
    let isVideo;
    let itemKey;
    let items2;
    let items3;
    let items4;
    let items5;
    let items6;
    let obj4;
    let obj6;
    let obj7;
    let onPress;
    let onRemove;
    let removeAccessibilityLabel;
    let tmp16;
    let tmp17;
    let tmp6;
    let uri;
    ({ isImage, isVideo, isHighlighted } = arg0);
    ({ itemKey, uri, fileName } = arg0);
    if (isHighlighted === undefined) {
      isHighlighted = false;
    }
    ({ onPress, onRemove } = arg0);
    ({ accessibilityLabel, accessibilityHint, removeAccessibilityLabel, children } = arg0);
    const tmp = closure_13();
    let tmp4 = isImage;
    if (!isImage) {
      tmp4 = isVideo;
    }
    if (isHighlighted) {
      diff = tmp5 - 4;
      tmp6 = tmp5;
    } else {
      tmp6 = tmp5;
      diff = tmp5;
    }
    let tmp8;
    if (tmp4) {
      tmp8 = tmp6;
    }
    const items = [onRemove];
    const callback = react.useCallback((nativeEvent) => {
      if ("remove" === nativeEvent.nativeEvent.actionName) {
        if (onRemove != null) {
          tmp();
        }
      }
    }, items);
    const tmp10 = useTileEntranceAnimatedStyle(itemKey);
    const obj = { name: "remove", label: intl.string(intl5.t.kFwAsa) };
    intl = intl5.intl;
    const items1 = [obj];
    const obj2 = { accessibilityRole: "button", accessibilityLabel, accessibilityHint, accessibilityActions: tmp16, onAccessibilityAction: tmp17, disabled: null == onPress, accessibilityState: { disabled: null == onPress }, onPress, style: items2, children: authStore2(View, obj4) };
    tmp16 = undefined;
    const PressableOpacity = Pressables.PressableOpacity;
    const tmp14 = React3;
    if (null != onRemove) {
      tmp16 = items1;
    }
    tmp17 = undefined;
    if (null != onRemove) {
      tmp17 = callback;
    }
    items2 = [tmp.pressableContainer, ];
    if (isHighlighted) {
      isHighlighted = tmp.highlightedTileContainer;
    }
    const obj3 = { children: items5 };
    items2[1] = isHighlighted;
    obj4 = { style: items3, children: items4 };
    items3 = [tmp.tileContainer, { width: tmp8, height: diff }, tmp10];
    View = _modDef1661.View;
    size = { uri, isImage, isVideo, width: tmp8, height: diff, maxFileWidth: num2, fileName, borderRadius: nativeDefault.radii.md };
    const tmp19 = AttachmentPreviewDefault;
    items4 = [unpackModuleId(tmp19, size), children];
    items5 = [unpackModuleId(PressableOpacity, obj2), ];
    const obj5 = { accessibilityRole: "button", accessibilityLabel: removeAccessibilityLabel, style: tmp.closeButton, onPress: onRemove, disabled: null == onRemove, accessibilityState: { disabled: null == onRemove }, hitSlop: { top: 4, bottom: 4, left: 4, right: 4 }, children: unpackModuleId(View2, obj6) };
    const PressableOpacity2 = tmp11(6961).PressableOpacity;
    obj6 = { style: items6, children: unpackModuleId(Icon, obj7) };
    items6 = [tmp.closeContainer, tmp10];
    View2 = _modDef1661.View;
    obj7 = { source: AssetRegistryDefault, size: native.Icon.Sizes.MEDIUM, color: nativeDefault.unsafe_rawColors.PRIMARY_500, style: tmp.closeButtonIcon };
    Icon = tmp11(1189).Icon;
    items5[1] = unpackModuleId(PressableOpacity2, obj5);
    return authStore2(tmp14, obj3);
  }
}
function CustomScrollView(scrollToEndOnAdd) {
  let callback1;
  let flag = scrollToEndOnAdd.scrollToEndOnAdd;
  if (flag === undefined) {
    flag = true;
  }
  const merged = Object.assign(scrollToEndOnAdd, Object.assign({ scrollToEndOnAdd: 0 }));
  let ref;
  let tmp2 = closure_13();
  ref = ref.useRef(0);
  const ref2 = ref.useRef(0);
  ref = ref.useRef(null);
  const items = [flag];
  const callback = ref.useCallback((current) => {
    current = ref.current;
    const current2 = ref2.current;
    let tmp3 = flag;
    const obj = useWindowDimensions;
    const tmp = ref;
    const tmp2 = current2 + obj.getWindowDimensions().width > current;
    if (flag) {
      tmp3 = current > current;
    }
    if (!tmp3) {
      tmp3 = tmp2;
    }
    if (tmp3) {
      const current3 = ref.current;
      if (current3 != null) {
        current3.scrollToEnd();
      }
    }
    tmp.current = current;
  }, items);
  let obj = { ref, onContentSizeChange: callback, onScroll: callback1, scrollEventThrottle: 16, contentContainerStyle: tmp2.scrollview };
  callback1 = ref.useCallback((nativeEvent) => {
    ref2.current = nativeEvent.nativeEvent.contentOffset.x;
  }, []);
  const merged1 = Object.assign(merged);
  return closure_11(closure_5, obj);
}
class ImageCarouselRow {
  constructor(arg0) {
    let children;
    let intl;
    let num2;
    let num4;
    let obj3;
    let scrollToEndOnAdd;
    let style;
    let visible;
    ({ visible, scrollToEndOnAdd } = arg0);
    if (scrollToEndOnAdd === undefined) {
      scrollToEndOnAdd = true;
    }
    ({ style, children } = arg0);
    const items = [closure_13().container, , ];
    let num = 0;
    const tmp2 = React3;
    if (visible) {
      num = IMAGE_CAROUSEL_TILE_HEIGHT + IMAGE_CAROUSEL_TILE_CLOSE_BUTTON_PADDING;
    }
    const obj = { height: num, marginTop: num2, marginBottom: num4 };
    num2 = 0;
    if (visible) {
      num2 = -1 * (IMAGE_CAROUSEL_TILE_CLOSE_BUTTON_PADDING - IMAGE_CAROUSEL_EXPERIMENT_TILE_MARGIN);
    }
    num4 = 0;
    if (visible) {
      num4 = 2 * IMAGE_CAROUSEL_EXPERIMENT_TILE_MARGIN;
    }
    items[1] = obj;
    items[2] = style;
    const obj2 = { style: items, children: unpackModuleId(CustomScrollView, obj3) };
    obj3 = { scrollToEndOnAdd, horizontal: true, keyboardShouldPersistTaps: "always", showsHorizontalScrollIndicator: false, accessibilityRole: "list", accessibilityLabel: intl.string(intl5.t.RhtzFe), children };
    intl = intl5.intl;
    return unpackModuleId(tmp2, obj2);
  }
}
let react = react_mod;
({ View: closure_4, StyleSheet, ScrollView: hasOwnProperty } = react_native);
const DraftType = DraftStore.DraftType;
const IMAGE_CAROUSEL_EXPERIMENT_TILE_MARGIN = ImageCarouselConstants.IMAGE_CAROUSEL_EXPERIMENT_TILE_MARGIN;
const IMAGE_CAROUSEL_TILE_CLOSE_BUTTON_PADDING = ImageCarouselConstants.IMAGE_CAROUSEL_TILE_CLOSE_BUTTON_PADDING;
const IMAGE_CAROUSEL_TILE_HEIGHT = ImageCarouselConstants.IMAGE_CAROUSEL_TILE_HEIGHT;
({ jsx: unpackModuleId, jsxs: closure_12 } = Fragment);
let createStyles = createStyles_mod;
let obj = { container: { width: "100%" }, pressableContainer: { marginHorizontal: 4 }, tileContainer: obj2, decorationsContainer: obj3, highlightedTileContainer: obj4, closeButton: rect, scrollview: { paddingTop: IMAGE_CAROUSEL_TILE_CLOSE_BUTTON_PADDING }, closeContainer: size, closeButtonIcon: obj5, altTagText: obj6, iconContainer: obj7, spoilerOverlay: obj8, footerRightContainer: rect1 };
obj2 = { position: "relative", minWidth: 60, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH, overflow: "hidden", borderRadius: nativeDefault.radii.md - 1 };
createStyles = createStyles.createStyles;
obj3 = { flex: 1, flexDirection: "row", justifyContent: "space-between", alignItems: "flex-end", padding: 4 };
let merged = Object.assign(StyleSheet.absoluteFillObject);
obj4 = { borderColor: nativeDefault.colors.INTERACTIVE_TEXT_ACTIVE, borderStyle: "solid", borderWidth: 2, borderRadius: 10 };
rect = { position: "absolute", top: -1 * IMAGE_CAROUSEL_EXPERIMENT_TILE_MARGIN, right: 2 };
size = { height: 20, width: 20, borderRadius: 20, alignItems: "center", justifyContent: "center", backgroundColor: nativeDefault.colors.BACKGROUND_SCRIM_LIGHTBOX };
obj5 = { borderRadius: nativeDefault.radii.lg, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER, tintColor: nativeDefault.colors.INTERACTIVE_TEXT_DEFAULT };
obj6 = { paddingHorizontal: nativeDefault.space.PX_4, lineHeight: 20, backgroundColor: nativeDefault.colors.BACKGROUND_SCRIM_LIGHTBOX, borderRadius: nativeDefault.radii.xs, textTransform: "uppercase" };
obj7 = { backgroundColor: nativeDefault.colors.BACKGROUND_SCRIM_LIGHTBOX, borderRadius: nativeDefault.radii.sm, padding: nativeDefault.space.PX_4 };
obj8 = {};
let merged1 = Object.assign(StyleSheet.absoluteFillObject);
rect1 = { position: "absolute", bottom: 4, right: 4, alignItems: "center", justifyContent: "center", alignContent: "center", backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH, padding: 4, borderRadius: 20, opacity: 0.85 };
createStyles(obj);
let closure_14 = { code: "(function ImageCarouselTsx1(){let[withTiming,animatedStylePropValue,STANDARD_EASING,withSpring]=this.__closure;return{opacity:withTiming(animatedStylePropValue.get(),{duration:300,easing:STANDARD_EASING},'respect-motion-settings'),transform:[{scale:withSpring(animatedStylePropValue.get(),{stiffness:80,damping:6,mass:0.3},'respect-motion-settings')}]};})" };
const memoResult = react.memo(function ImageCarousel(arg0) {
  let attachments;
  let channelId;
  let headerElement;
  let highlightThumbnails;
  let items2;
  let onEdit;
  ({ attachments, channelId } = arg0);
  ({ headerElement, highlightThumbnails } = arg0);
  if (highlightThumbnails === undefined) {
    highlightThumbnails = false;
  }
  react = undefined;
  let tmp = null != attachments && attachments.length > 0;
  let items = [channelId];
  const onRemove = react.useCallback((arg0) => {
    const obj = UploadAttachmentActionCreatorsDefault;
    obj.remove(channelId, arg0, DraftType.ChannelMessage);
  }, items);
  const items1 = [channelId, onRemove];
  react = react.useCallback((arg0, arg1) => {
    if (callback != null) {
      tmp(arg0);
    }
    const items = [arg1];
    const obj = MediaKeyboardUtils;
    obj.addImagesFromPicker(channelId, items, Upload.UploadOrigin.IMAGE_EDITOR);
  }, items1);
  const tmp3 = closure_12;
  const tmp4 = ImageCarouselRow;
  if (!tmp) {
    tmp = null != headerElement;
  }
  let obj = { visible: tmp, children: items2 };
  items2 = [headerElement, ];
  let mapped = null;
  if (null != attachments) {
    const _Object = Object;
    const values = Object.values(attachments);
    mapped = values.map((upload) => {
      const obj = { channelId, highlightThumbnails, onEdit, onRemove, upload };
      return unpackModuleId(Tile, obj, upload.uniqueId);
    });
  }
  items2[1] = mapped;
  return tmp3(tmp4, obj);
});
size = size_mod;
let result = size.fileFinishedImporting("components_native/chat/ImageCarousel.tsx");

export default memoResult;
export { useTileEntranceAnimatedStyle };
export { UploadAttachmentTile };
export { ImageCarouselTile };
export { ImageCarouselRow };
