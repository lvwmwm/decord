// Module ID: 15283
// Function ID: 15284
// Name: CollectiblesSelectionGrid
// Dependencies: [32, 19, 17, 21, 575, 5396, 5923, 7790, 12, 2]
// Exports: CollectiblesSelectionGrid

// Module 15283 (CollectiblesSelectionGrid)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import Text_Text from "Text/Text" /* 5923 */;
import defaultMVCPConfig from "defaultMVCPConfig" /* 7790 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import createStyles_mod from "createStyles" /* 5396 */;
import size from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
let obj2;
let obj3;
function OptionRow(arg0) {
  let items;
  ({ items, optionSize: require, renderOption: dependencyMap, getItemKey: _slicedToArray } = arg0);
  const tmp = closure_9();
  const obj = defaultMVCPConfig;
  const getMappingKey = obj.useMappingHelper().getMappingKey;
  return <closure_5 style={tmp.row}>{items.map((item, index) => < key={getMappingKey(_slicedToArray(arg0), arg1)}>{dependencyMap(arg0, require)}</>)}</closure_5>;
}
let react = react_mod;
({ ActivityIndicator: closure_4, View: hasOwnProperty } = react_native);
const jsx = Fragment.jsx;
const PX_12 = nativeDefault.space.PX_12;
const PX_16 = nativeDefault.space.PX_16;
let createStyles = createStyles_mod;
let obj = { list: { flex: 1 }, loadingContainer: obj2, header: obj3, row: { flexDirection: "row", gap: PX_12, paddingHorizontal: PX_16, paddingBottom: PX_12 } };
obj2 = { paddingVertical: nativeDefault.space.PX_80, alignItems: "center" };
createStyles = createStyles.createStyles;
obj3 = { paddingHorizontal: PX_16, paddingTop: nativeDefault.space.PX_8, paddingBottom: nativeDefault.space.PX_12 };
let closure_9 = createStyles(obj);
let closure_10 = react.memo(function SectionHeader(header) {
  header = header.header;
  return <hasOwnProperty style={closure_9().header}>{jsx(Text_Text.Heading, { variant: "heading-xs/medium", color: "mobile-text-heading-primary", children: header })}</hasOwnProperty>;
});
const result = size.fileFinishedImporting("modules/user_settings/profiles/native/profile_editor_v2/CollectiblesSelectionGrid.tsx");

export function CollectiblesSelectionGrid(sections) {
  let _undefined;
  let accessibilityLabel;
  let bottomInset;
  let c3;
  let obj3;
  let obj5;
  let selectedSkuId;
  let tmp11Result;
  let tmp3;
  sections = sections.sections;
  const renderOption = sections.renderOption;
  const getItemKey = sections.getItemKey;
  let flag = sections.isFetching;
  ({ accessibilityLabel, selectedSkuId, bottomInset } = sections);
  if (flag === undefined) {
    flag = false;
  }
  react = undefined;
  const tmp = closure_9();
  let obj = react;
  [tmp3, c3] = getItemKey(react.useState(0), 2);
  let num = 0;
  const tmp2 = getItemKey(react.useState(0), 2);
  const callback = react.useCallback((nativeEvent) => {
    _undefined(nativeEvent.nativeEvent.layout.width);
  }, []);
  if (tmp3 > 0) {
    let tmp6 = PX_12;
    num = (tmp3 - 2 * PX_16 - 2 * PX_12) / 3;
  }
  let items = [sections];
  const items1 = [getItemKey, renderOption, num];
  const memo = obj.useMemo(() => {
    let items = [];
    let item = sections.forEach((header) => {
      items = header;
      let obj = { type: "header", key: "header-" + header.section, header: header.header };
      items.push(obj);
      const obj2 = items(closure_1_1[8]);
      const chunkResult = obj2.chunk(header.items, 3);
      const item = chunkResult.forEach((items, index) => {
        const obj = { type: "row", key: "row-" + header.section + "-" + index, items };
        items.push(obj);
      });
    });
    return items;
  }, items);
  const callback1 = obj.useCallback((item) => {
    let tmp6;
    item = item.item;
    if ("header" === item.type) {
      tmp6 = <closure_10 header={item.header} />;
    } else {
      tmp6 = <OptionRow items={item.items} optionSize={num} renderOption={renderOption} getItemKey={getItemKey} />;
    }
    return tmp6;
  }, items1);
  const callback2 = obj.useCallback((type) => type.type, []);
  if (flag) {
    let obj2 = { style: tmp.loadingContainer, children: <num animating size="large" /> };
    obj3 = obj2;
  } else {
    obj3 = { style: tmp.list, accessibilityRole: "radiogroup", accessibilityLabel, onLayout: callback, children: tmp11Result };
    tmp11Result = null;
    if (tmp3 > 0) {
      const obj4 = { data: memo, renderItem: callback1, getItemType: callback2, keyExtractor: tmp10, extraData: selectedSkuId, contentContainerStyle: obj5, keyboardShouldPersistTaps: "always" };
      obj5 = { paddingBottom: bottomInset };
      tmp11Result = tmp11(sections(renderOption[7]).BottomSheetFlashList, obj4);
    }
  }
  return <tmp12 {...obj3} />;
}
