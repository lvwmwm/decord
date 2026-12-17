// Module ID: 14912
// Function ID: 14913
// Name: MediaViewerThumbnails
// Dependencies: [32, 19, 17, 9032, 21, 14913, 5837, 575, 1661, 5832, 1382, 5315, 1114, 6042, 9006, 7528, 2]
// Exports: default

// Module 14912 (MediaViewerThumbnails)
import intl3 from "intl" /* 1114 */;
import _modDef1661 from "module_1661" /* 1661 */;
import VisualEffectViewDefault from "VisualEffectView" /* 5832 */;
import useToken from "useToken" /* 5837 */;
import FastImageDefault from "FastImage" /* 6042 */;
import useMediaItemSpoilerState from "useMediaItemSpoilerState" /* 14913 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Constants from "Constants" /* 9032 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5315 */;
import size from "module_2" /* 2 */;

let THUMBNAIL_HEIGHT;
let THUMBNAIL_MARGIN;
let c9;
let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let tmp;
const PlatformUtils = tmp(1382);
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
      const View = tmp7(1661).View;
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
  let firstIndex;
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
  ({ numSources, selectedIndex, firstIndex, useThumbnailStyle } = source);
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
  const View = _modDef1661.View;
  intl = intl3.intl;
  intl2 = intl3.intl;
  items3 = [, ];
  obj3 = { index: index - firstIndex + 1, total: numSources };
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
  let tmp11;
  let useThumbnailsProps;
  syncer = syncer.syncer;
  let selectedIndex;
  let start;
  let count;
  const getSource = syncer.getSource;
  ({ useThumbnailsProps, onEndReached, onEndReachedThreshold } = syncer);
  const tmp = closure_11();
  let obj = syncer(selectedIndex[14]);
  const tmp3 = selectedIndex;
  selectedIndex = start(obj.useSelectedMediaSource(syncer), 1)[0];
  let obj2 = count;
  let items = [syncer, selectedIndex];
  const memo = count.useMemo(() => syncer.getThumbnailRange(first), items);
  start = memo.start;
  count = memo.count;
  const thumbnailsProps = useThumbnailsProps(memo);
  const headerBufferSize = thumbnailsProps.headerBufferSize;
  const bufferStyle = thumbnailsProps.bufferStyle;
  const footerBufferSize = thumbnailsProps.footerBufferSize;
  const onSelect = thumbnailsProps.onSelect;
  const useThumbnailStyle = thumbnailsProps.useThumbnailStyle;
  const items1 = [count];
  ({ ref, scrollEnabled, onScroll, screenWidth } = thumbnailsProps);
  const memo1 = count.useMemo(() => {
    const obj = { length: count };
    return Array.from(obj, (arg0, arg1) => arg1 * footerBufferSize);
  }, items1);
  const items2 = [getSource, start, count, selectedIndex, onSelect, useThumbnailStyle];
  const items3 = [count];
  const callback = count.useCallback((arg0, arg1) => {
    const obj = { index: start + arg1, firstIndex: start, source: getSource(start + arg1), numSources: count, selectedIndex, onSelect, useThumbnailStyle };
    return metroImportAll(closure_12, obj);
  }, items2);
  const memo2 = count.useMemo(() => {
    const items = [count];
    return items;
  }, items3);
  const items4 = [closure_13, scrollEnabled];
  let c0;
  [tmp10, tmp11] = items4;
  const obj3 = syncer(selectedIndex[8]);
  const tmp2 = syncer;
  class MediaViewerThumbnailsTsx1 {
    constructor() {
      const obj = { scrollEnabled: _undefined.get() };
      return obj;
    }
  }
  const items5 = [tmp11];
  MediaViewerThumbnailsTsx1.__closure = items5;
  MediaViewerThumbnailsTsx1.__workletHash = 12189184507540;
  MediaViewerThumbnailsTsx1.__initData = tmp10;
  const items6 = [headerBufferSize, bufferStyle];
  const animatedProps = obj3.useAnimatedProps(MediaViewerThumbnailsTsx1);
  const items7 = [footerBufferSize, bufferStyle];
  const callback1 = obj2.useCallback(() => {
    let items;
    const obj = { style: items };
    items = [, ];
    const obj2 = { width: headerBufferSize };
    items[0] = obj2;
    items[1] = bufferStyle;
    return metroImportAll(_modDef1661.View, obj);
  }, items6);
  const callback2 = obj2.useCallback(() => {
    let items;
    const obj = { style: items };
    items = [, ];
    const obj2 = { width: footerBufferSize };
    items[0] = obj2;
    items[1] = bufferStyle;
    return metroImportAll(_modDef1661.View, obj);
  }, items7);
  const obj4 = { ref, style: tmp.containerPortrait, sections: memo2, stickyHeaderFooter: true, disableContentWrappers: true, automaticallyAdjustContentInsets: false, showsVerticalScrollIndicator: false, showsHorizontalScrollIndicator: false, initialScrollStart: memo1[selectedIndex - start], itemSize: footerBufferSize, renderItem: callback, onScroll, horizontal: true, headerSize: headerBufferSize, footerSize: footerBufferSize, renderHeader: callback1, renderFooter: callback2, onEndReached, endReachedThreshold: onEndReachedThreshold, chunkBase: screenWidth, snapToOffsets: memo1, animatedProps };
  return onSelect(tmp2(tmp3[15]).AnimatedFastList, obj4, start);
};
