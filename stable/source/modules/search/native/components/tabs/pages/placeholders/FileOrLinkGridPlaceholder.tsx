// Module ID: 19635
// Function ID: 19636
// Name: FileOrLinkGridPlaceholder
// Dependencies: [19, 21, 19610, 5783, 1659, 19636, 2]
// Exports: default

// Module 19635 (FileOrLinkGridPlaceholder)
import Fragment from "Fragment" /* 21 */;
import _modDef1659 from "module_1659" /* 1659 */;
import useFontScale from "useFontScale" /* 5783 */;
import usePlaceholderStyles from "usePlaceholderStyles" /* 19610 */;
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
  const View = _modDef1659.View;
  return <View style={items1} pointerEvents="none">{null}</View>;
};
