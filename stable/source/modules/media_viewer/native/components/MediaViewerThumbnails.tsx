// Module ID: 14786
// Function ID: 14787
// Name: MediaViewerThumbnails
// Dependencies: [32, 19, 17, 8947, 21, 14787, 5753, 575, 1659, 5748, 1381, 5244, 1113, 5958, 8921, 7443, 2]
// Exports: default

// Module 14786 (MediaViewerThumbnails)
import intl3 from "intl" /* 1113 */;
import _modDef1659 from "module_1659" /* 1659 */;
import VisualEffectViewDefault from "VisualEffectView" /* 5748 */;
import useToken from "useToken" /* 5753 */;
import FastImageDefault from "FastImage" /* 5958 */;
import useMediaItemSpoilerState from "useMediaItemSpoilerState" /* 14787 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Constants from "Constants" /* 8947 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5244 */;
import size from "module_2" /* 2 */;

let THUMBNAIL_HEIGHT;
let THUMBNAIL_MARGIN;
let c9;
let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let tmp;
const PlatformUtils = tmp(1381);
function ObscuredView(source) {
  let items;
  let obj3;
  let tmp4;
  let tmp5;
  let tmp7Result;
  source = source.source;
  const index = source.index;
  const obj = useMediaItemSpoilerState;
  [tmp4, tmp5] = obj.useMediaItemSpoilerState(index);
  _slicedToArray(obj.useMediaItemSpoilerState(index), 2);
  useToken;
  let tmp10Result = null;
  if (tmp4) {
    if (source.spoiler) {
      const obj2 = { style: items, children: metroImportAll(tmp7Result, obj3) };
      items = [metroRequire.absoluteFill, tmp5];
      const View = tmp7(1659).View;
      let str = "light";
      tmp7Result = VisualEffectViewDefault;
      const tmp11 = metroRequire;
      const tmpResult = PlatformUtils;
      if (tmpResult.isAndroid()) {
        str = "dark";
      }
      obj3 = { blurTheme: str, style: tmp11.absoluteFill, android_fallbackColor: tmp8 };
      tmp10Result = tmp10(View, obj2);
    } else {
      tmp10Result = null;
    }
  }
  return tmp10Result;
}
({ Pressable: hasOwnProperty, StyleSheet: metroRequire } = react_native);
({ THUMBNAIL_WIDTH_MARGIN: metroImportDefault, THUMBNAIL_MARGIN, THUMBNAIL_HEIGHT } = Constants);
({ jsx: metroImportAll, jsxs: c9 } = Fragment);
let obj = { containerPortrait: { height: 60 }, thumbnailButtonPortrait: { overflow: "hidden", marginHorizontal: THUMBNAIL_MARGIN, borderRadius: 2 }, thumbnailImagePortrait: { height: THUMBNAIL_HEIGHT, width: "100%" } };
let closure_11 = createStyles.createStyles(obj);
let closure_12 = react.memo(function MediaThumbnail(source) {
  let intl;
  let intl2;
  let items2;
  let items3;
  let numSources;
  let obj2;
  let obj3;
  let selectedIndex;
  let useThumbnailStyle;
  source = source.source;
  const index = source.index;
  const onSelect = source.onSelect;
  ({ numSources, selectedIndex, useThumbnailStyle } = source);
  const tmp = closure_11();
  let first = source;
  if (Array.isArray(source)) {
    first = source[0];
  }
  const items = [first];
  const memo = react.useMemo(() => {
    let thumbnail = first.thumbnail;
    if (thumbnail == null) {
      thumbnail = first;
    }
    return { uri: thumbnail.uri };
  }, items);
  const items1 = [onSelect, index];
  const thumbnailStyle = useThumbnailStyle(first, index);
  const callback = react.useCallback(() => onSelect(index), items1);
  const obj = { style: items2, children: React4(hasOwnProperty, obj2) };
  items2 = [tmp.thumbnailButtonPortrait, thumbnailStyle];
  obj2 = { needsOffscreenAlphaCompositing: true, renderToHardwareTextureAndroid: true, accessibilityRole: "imagebutton", accessibilityLabel: intl.string(intl3.t.lS0xTe), accessibilityHint: intl2.formatToPlainString(intl3.t["9FoDB/"], obj3), accessibilityState: { selected: selectedIndex === index }, onPress: callback, children: items3 };
  const View = _modDef1659.View;
  intl = intl3.intl;
  intl2 = intl3.intl;
  items3 = [, ];
  obj3 = { index: index + 1, total: numSources };
  const obj4 = { style: tmp.thumbnailImagePortrait, source: memo, enableAnimation: false };
  items3[0] = metroImportAll(FastImageDefault, obj4);
  items3[1] = metroImportAll(ObscuredView, { source: first, index });
  return metroImportAll(View, obj);
});
let closure_13 = { code: "(function MediaViewerThumbnailsTsx1(){let[scrollEnabled]=this.__closure;return{scrollEnabled:scrollEnabled.get()};})" };
const result = size.fileFinishedImporting("modules/media_viewer/native/components/MediaViewerThumbnails.tsx");

export default function MediaViewerThumbnails(syncer) {
  let onEndReached;
  let onEndReachedThreshold;
  let onScroll;
  let ref;
  let screenWidth;
  let scrollEnabled;
  let tmp10;
  let tmp9;
  syncer = syncer.syncer;
  const sources = syncer.sources;
  ({ onEndReached, onEndReachedThreshold } = syncer);
  const tmp = closure_11();
  const thumbnailsProps = syncer.useThumbnailsProps();
  const headerBufferSize = thumbnailsProps.headerBufferSize;
  const bufferStyle = thumbnailsProps.bufferStyle;
  const footerBufferSize = thumbnailsProps.footerBufferSize;
  const onSelect = thumbnailsProps.onSelect;
  const useThumbnailStyle = thumbnailsProps.useThumbnailStyle;
  let obj = onSelect;
  let items = [sources.length];
  ({ ref, scrollEnabled, onScroll, screenWidth } = thumbnailsProps);
  const memo = onSelect.useMemo(() => {
    const obj = { length: sources.length };
    return Array.from(obj, (arg0, arg1) => arg1 * closure_1_7);
  }, items);
  let obj2 = sources(bufferStyle[14]);
  const selectedIndex = footerBufferSize(obj2.useSelectedMediaSource(syncer), 1)[0];
  const items1 = [sources, selectedIndex, onSelect, useThumbnailStyle];
  const items2 = [sources.length];
  const callback = onSelect.useCallback((arg0, index) => {
    const obj = { index, source: sources[index], numSources: sources.length, selectedIndex, onSelect, useThumbnailStyle };
    return metroImportAll(closure_12, obj);
  }, items1);
  const memo1 = onSelect.useMemo(() => {
    const items = [sources.length];
    return items;
  }, items2);
  const items3 = [closure_13, scrollEnabled];
  let c0;
  [tmp9, tmp10] = items3;
  const obj3 = sources(bufferStyle[8]);
  const tmp4 = sources;
  const tmp5 = bufferStyle;
  class MediaViewerThumbnailsTsx1 {
    constructor() {
      const obj = { scrollEnabled: _undefined.get() };
      return obj;
    }
  }
  const items4 = [tmp10];
  MediaViewerThumbnailsTsx1.__closure = items4;
  MediaViewerThumbnailsTsx1.__workletHash = 12189184507540;
  MediaViewerThumbnailsTsx1.__initData = tmp9;
  const items5 = [headerBufferSize, bufferStyle];
  const animatedProps = obj3.useAnimatedProps(MediaViewerThumbnailsTsx1);
  const items6 = [footerBufferSize, bufferStyle];
  const callback1 = obj.useCallback(() => {
    let items;
    const obj = { style: items };
    items = [, ];
    const obj2 = { width: headerBufferSize };
    items[0] = obj2;
    items[1] = bufferStyle;
    return metroImportAll(_modDef1659.View, obj);
  }, items5);
  const callback2 = obj.useCallback(() => {
    let items;
    const obj = { style: items };
    items = [, ];
    const obj2 = { width: footerBufferSize };
    items[0] = obj2;
    items[1] = bufferStyle;
    return metroImportAll(_modDef1659.View, obj);
  }, items6);
  const obj4 = { ref, style: tmp.containerPortrait, sections: memo1, stickyHeaderFooter: true, disableContentWrappers: true, automaticallyAdjustContentInsets: false, showsVerticalScrollIndicator: false, showsHorizontalScrollIndicator: false, initialScrollStart: memo[selectedIndex], itemSize, renderItem: callback, onScroll, horizontal: true, headerSize: headerBufferSize, footerSize: footerBufferSize, renderHeader: callback1, renderFooter: callback2, onEndReached, endReachedThreshold: onEndReachedThreshold, chunkBase: screenWidth, snapToOffsets: memo, animatedProps };
  return closure_8(tmp4(tmp5[15]).AnimatedFastList, obj4);
};
