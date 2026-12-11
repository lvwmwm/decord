// Module ID: 19577
// Function ID: 19578
// Name: MediaGrid
// Dependencies: [19, 17, 9106, 21, 5242, 19573, 13307, 7626, 19554, 2]
// Exports: default

// Module 19577 (MediaGrid)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import SearchPlatformUtils from "SearchPlatformUtils" /* 13307 */;
import MediaGridItemDefault from "MediaGridItem" /* 19573 */;
import react from "react" /* 19 */;
import SearchConstants from "SearchConstants" /* 9106 */;
import createStyles from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

let SEARCH_LIST_HORIZONTAL_PADDING;
let hasOwnProperty;
let metroRequire;
let obj2;
const View = react_native.View;
({ SEARCH_LIST_HORIZONTAL_PADDING, MEDIA_NUM_COLUMNS: hasOwnProperty, MEDIA_ITEM_GAP_WIDTH: metroRequire } = SearchConstants);
const jsx = Fragment.jsx;
const obj = { container: obj2 };
obj2 = { paddingLeft: SEARCH_LIST_HORIZONTAL_PADDING - 2, paddingRight: SEARCH_LIST_HORIZONTAL_PADDING + 4 };
let closure_8 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/search/native/components/list/rows/MediaGrid.tsx");

export default function MediaGrid(media) {
  media = media.media;
  const mediaSize = media.mediaSize;
  const onPress = media.onPress;
  const animate = media.animate;
  const items = [media.length, mediaSize, onPress, animate];
  const tmp = closure_8();
  const callback = animate.useCallback((arg0) => {
    let index;
    let item;
    ({ item, index } = arg0);
    MediaGridItemDefault;
    const obj2 = SearchPlatformUtils;
    const obj3 = { itemIndex: index, numItems: media.length, numColumns: hasOwnProperty, spacing: metroRequire };
    return <tmp animate={animate} size={mediaSize} media={item} onPress={onPress} containerStyle={obj2.getMediaGridItemStyles(obj3)} />;
  }, items);
  let obj2 = { numColumns, data: media, renderItem: callback, ItemSeparatorComponent: media(onPress[8]).MediaVerticalSeparator, scrollEnabled: false };
  const FlashList = media(onPress[7]).FlashList;
  return <View style={tmp.container}>{null}</View>;
};
