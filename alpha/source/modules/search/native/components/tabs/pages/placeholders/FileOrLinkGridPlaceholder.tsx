// Module ID: 19386
// Function ID: 19387
// Name: FileOrLinkGridPlaceholder
// Dependencies: [19, 21, 19362, 5728, 1658, 19387, 2]
// Exports: default

// Module 19386 (FileOrLinkGridPlaceholder)
import Fragment from "Fragment" /* 21 */;
import _modDef1658 from "module_1658" /* 1658 */;
import useFontScale from "useFontScale" /* 5728 */;
import usePlaceholderStyles from "usePlaceholderStyles" /* 19362 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let size = size_mod;
const result = size.fileFinishedImporting("modules/search/native/components/tabs/pages/placeholders/FileOrLinkGridPlaceholder.tsx");

export default function FileOrLinkGridPlaceholderItem(imageStyle) {
  imageStyle = imageStyle.imageStyle;
  const containerStyle = imageStyle.containerStyle;
  const obj = usePlaceholderStyles;
  const placeholderAnimatedStyle = obj.usePlaceholderAnimatedStyle(true);
  const width = imageStyle.width;
  const obj2 = useFontScale;
  const sum = imageStyle.height + 108 * obj2.useFontScale();
  let c1 = sum;
  const items = [width, sum];
  const memo = react.useMemo(() => {
    size = { width, height };
    return size;
  }, items);
  const items1 = [containerStyle, placeholderAnimatedStyle];
  const View = _modDef1658.View;
  return <View style={items1} pointerEvents="none">{null}</View>;
};
