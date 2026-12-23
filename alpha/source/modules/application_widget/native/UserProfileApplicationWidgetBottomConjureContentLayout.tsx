// Module ID: 15453
// Function ID: 15454
// Name: UserProfileApplicationWidgetBottomConjureContentLayout
// Dependencies: [19, 17, 21, 5396, 575, 15443, 11087, 11084, 15445, 15444, 5923, 6119, 8152, 2]
// Exports: default

// Module 15453 (UserProfileApplicationWidgetBottomConjureContentLayout)
import nativeDefault from "native" /* 575 */;
import MaskedLinkUtils from "MaskedLinkUtils" /* 8152 */;
import _mod11084 from "module_11084" /* 11084 */;
import UserProfileApplicationWidgetSkeletons from "UserProfileApplicationWidgetSkeletons" /* 15444 */;
import ApplicationWidgetMarkupUtils from "ApplicationWidgetMarkupUtils" /* 15445 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5396 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;

let c3;
let closure_4;
let hasOwnProperty;
let metroImportDefault;
let metroRequire;
let obj10;
let obj11;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let obj8;
let obj9;
let size;
let size1;
let size2;
let size3;
function getPlainText(surrogate) {
  let str;
  if (Array.isArray(surrogate)) {
    const mapped = surrogate.map(getPlainText);
    str = mapped.join("");
  } else {
    if (typeof surrogate.surrogate === "string") {
      if ("" !== surrogate.surrogate) {
        str = surrogate.surrogate;
      }
    }
    if (typeof surrogate.content === "string") {
      str = surrogate.content;
    } else {
      str = "";
      if (null != surrogate.content) {
        str = getPlainText(surrogate.content);
      }
    }
  }
  return str;
}
function ConjureContentItem(widgetName) {
  let disableInteraction;
  let fields;
  let gridItem;
  let href;
  let items6;
  let items7;
  let items8;
  let layout;
  let obj13;
  let obj4;
  let plainString;
  let range;
  let resolveFieldValue;
  let singleThumbnail;
  let slots;
  let tmp29;
  ({ layout, fields } = widgetName);
  ({ slots, resolveFieldValue } = widgetName);
  ({ numberFormat: dependencyMap, disableInteraction } = widgetName);
  widgetName = widgetName.widgetName;
  let c6;
  let c7;
  const tmp = closure_8();
  const tmp3 = dependencyMap;
  let obj = fields(15443);
  let closure_4 = obj.useEmojiOverflowStyle("body-sm/normal");
  let obj2 = fields(15443);
  let closure_5 = obj2.useEmojiOverflowStyle("body-xs/normal");
  const WIDGET_BOTTOM_CONJURE_SINGLE_LINE_LIST = fields(11087).ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_SINGLE_LINE_LIST;
  const WIDGET_BOTTOM_CONJURE_GRID = fields(11087).ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_GRID;
  const url = fields.url;
  let items = [fields(11084).ResolvedValueType.STRING];
  let iter = resolveFieldValue(url, items);
  let value;
  if (iter != null) {
    value = iter.value;
  }
  c6 = value;
  let isSafeConjureItemUrlResult = !disableInteraction;
  if (isSafeConjureItemUrlResult) {
    const tmp2Result = fields(11084);
    isSafeConjureItemUrlResult = tmp2Result.isSafeConjureItemUrl(value);
  }
  c7 = isSafeConjureItemUrlResult;
  let fieldValue = null;
  if (slots.has("thumbnail")) {
    const thumbnail = fields.thumbnail;
    const items1 = [tmp2(11084).ResolvedValueType.MEDIA];
    fieldValue = resolveFieldValue(thumbnail, items1);
  }
  const current = fields.current;
  const items2 = [tmp2(11084).ResolvedValueType.NUMBER];
  const iter2 = resolveFieldValue(current, items2);
  const max = fields.max;
  const items3 = [tmp2(11084).ResolvedValueType.NUMBER];
  const iter3 = resolveFieldValue(max, items3);
  let isFiniteResult = null != iter2;
  if (isFiniteResult) {
    const _Number = Number;
    isFiniteResult = Number.isFinite(iter2.value);
  }
  let num = 0;
  if (isFiniteResult) {
    num = 0;
    if (null != iter3) {
      const _Number2 = Number;
      num = 0;
      if (Number.isFinite(iter3.value)) {
        num = 0;
        if (iter3.value > 0) {
          const tmp2Result2 = fields(11084);
          num = tmp2Result2.resolveProgressPercentage(iter2, iter3);
        }
      }
    }
  }
  if (layout === WIDGET_BOTTOM_CONJURE_GRID) {
    singleThumbnail = tmp.gridThumbnail;
  } else if (layout === WIDGET_BOTTOM_CONJURE_SINGLE_LINE_LIST) {
    singleThumbnail = tmp.singleThumbnail;
  } else {
    let str = "current";
    singleThumbnail = slots.has("current") ? tmp.doubleProgressThumbnail : tmp.doubleThumbnail;
  }
  let tmp12 = null;
  if (slots.has("thumbnail")) {
    let tmp14;
    if (null != fieldValue) {
      let obj3 = { source: obj4, style: singleThumbnail, resizeMode: "cover" };
      obj4 = { uri: fieldValue.media.url };
      tmp14 = closure_5(resolveFieldValue(6119), obj3);
    } else {
      let tmp13 = closure_5;
      const obj5 = { style: singleThumbnail };
      tmp14 = closure_5(tmp2(15444).ImageSkeleton, obj5);
    }
    tmp12 = tmp14;
  }
  function renderLabel(label) {
    let str5;
    if (null == fields[label]) {
      return null;
    } else {
      let str = "body-xs/normal";
      if ("label" === label) {
        str = "body-sm/normal";
      }
      const items = [_mod11084.ResolvedValueType.STRING, _mod11084.ResolvedValueType.NUMBER];
      const iter = resolveFieldValue(fields[label], items);
      if (null == iter) {
        const obj = { variant: str };
        return hasOwnProperty(UserProfileApplicationWidgetSkeletons.TextSkeleton, obj);
      } else {
        let formatResult;
        let str3;
        if (typeof iter.value === "number") {
          formatResult = dependencyMap.format(iter.value);
        } else {
          formatResult = iter.value;
        }
        if (!c7) {
          let result;
          const tmp7 = disableInteraction;
          if (!tmp7) {
            const obj2 = { linkVariant: str };
            const tmp3Result = ApplicationWidgetMarkupUtils;
            result = tmp3Result.parseApplicationWidgetText(formatResult, obj2);
          }
          const obj3 = { variant: str, color: str5, lineClamp: 1, style: "label" === label ? closure_4 : hasOwnProperty, children: result };
          str5 = "text-link";
          const Text = tmp3(5923).Text;
          const tmp13 = hasOwnProperty;
          if (!tmp6) {
            let str6 = "text-subtle";
            if ("label" === label) {
              str6 = "text-default";
            }
            str5 = str6;
          }
          return tmp13(Text, obj3);
        }
        const tmp3Result2 = ApplicationWidgetMarkupUtils;
        const result1 = tmp3Result2.parseApplicationWidgetTextToAST(formatResult);
        const _Array = Array;
        if (Array.isArray(result1)) {
          const mapped = result1.map(getPlainText);
          str3 = mapped.join("");
        } else {
          if (typeof result1.surrogate === "string") {
            if ("" !== result1.surrogate) {
              str3 = result1.surrogate;
            }
          }
          if (typeof result1.content === "string") {
            str3 = result1.content;
          } else {
            str3 = "";
            if (null != result1.content) {
              let str2;
              const content = result1.content;
              const _Array2 = Array;
              if (Array.isArray(content)) {
                const mapped1 = content.map(getPlainText);
                str2 = mapped1.join("");
              } else {
                if (typeof content.surrogate === "string") {
                  if ("" !== content.surrogate) {
                    str2 = content.surrogate;
                  }
                }
                if (typeof content.content === "string") {
                  str2 = content.content;
                } else {
                  str2 = "";
                  if (null != content.content) {
                    str2 = getPlainText(content.content);
                  }
                }
              }
              str3 = str2;
            }
          }
        }
        result = str3;
      }
    }
  }
  const renderLabelResult = renderLabel("label");
  const renderLabelResult1 = renderLabel("sublabel");
  let renderLabelResult2 = null;
  if (layout === WIDGET_BOTTOM_CONJURE_SINGLE_LINE_LIST) {
    let str2 = "left_label";
    renderLabelResult2 = renderLabel("left_label");
  }
  let renderLabelResult3 = null;
  if (layout === WIDGET_BOTTOM_CONJURE_SINGLE_LINE_LIST) {
    let str3 = "right_label";
    renderLabelResult3 = renderLabel("right_label");
  }
  let tmp22Result = null != renderLabelResult || null != renderLabelResult1;
  function resolvePlainString(label) {
    if (null == label) {
      return null;
    } else {
      const items = [_mod11084.ResolvedValueType.STRING, _mod11084.ResolvedValueType.NUMBER];
      const iter = resolveFieldValue(label, items);
      const tmp7 = require;
      if (null == iter) {
        return null;
      } else {
        let formatResult;
        let str2;
        if (typeof iter.value === "number") {
          formatResult = dependencyMap.format(iter.value);
        } else {
          formatResult = iter.value;
        }
        const tmp7Result = tmp7(15445);
        const result = tmp7Result.parseApplicationWidgetTextToAST(formatResult);
        const _Array = Array;
        if (Array.isArray(result)) {
          const mapped = result.map(getPlainText);
          str2 = mapped.join("");
        } else {
          if (typeof result.surrogate === "string") {
            if ("" !== result.surrogate) {
              str2 = result.surrogate;
            }
          }
          if (typeof result.content === "string") {
            str2 = result.content;
          } else {
            str2 = "";
            if (null != result.content) {
              let str;
              const content = result.content;
              const _Array2 = Array;
              if (Array.isArray(content)) {
                const mapped1 = content.map(getPlainText);
                str = mapped1.join("");
              } else {
                if (typeof content.surrogate === "string") {
                  if ("" !== content.surrogate) {
                    str = content.surrogate;
                  }
                }
                if (typeof content.content === "string") {
                  str = content.content;
                } else {
                  str = "";
                  if (null != content.content) {
                    str = getPlainText(content.content);
                  }
                }
              }
              str2 = str;
            }
          }
        }
        return str2;
      }
    }
  }
  const obj6 = { children: null };
  const tmp23 = c6;
  if (layout === WIDGET_BOTTOM_CONJURE_SINGLE_LINE_LIST) {
    const items4 = [tmp12, , , ];
    let tmp30 = null != renderLabelResult2;
    if (tmp30) {
      const obj7 = { style: tmp.singleSide, children: renderLabelResult2 };
      tmp30 = closure_5(closure_4, obj7);
    }
    items4[1] = tmp30;
    const obj8 = { style: tmp.labels, children: renderLabelResult };
    items4[2] = closure_5(closure_4, obj8);
    let tmp33Result = null != renderLabelResult3;
    const tmp33 = closure_5;
    const tmp34 = closure_4;
    if (tmp33Result) {
      const obj9 = { style: tmp.singleSide, children: renderLabelResult3 };
      tmp33Result = tmp33(tmp34, obj9);
    }
    items4[3] = tmp33Result;
    obj6.children = items4;
    tmp29 = obj6;
  } else {
    let tmp22Result3;
    const items5 = [tmp12, ];
    if (tmp22Result) {
      const obj10 = { style: tmp.itemText, children: items7 };
      if (tmp22Result) {
        const obj11 = { style: tmp.labels, children: items6 };
        items6 = [renderLabelResult, renderLabelResult1];
        tmp22Result = tmp22(tmp25, obj11);
      }
      items7 = [tmp22Result, ];
      if (isFiniteResult) {
        const obj12 = { style: tmp.progressContainer, accessibilityRole: "progressbar", accessibilityLabel: plainString, accessibilityValue: range, children: closure_5(closure_4, obj13) };
        plainString = resolvePlainString(fields.label);
        if (plainString == null) {
          plainString = widgetName;
        }
        let num2;
        if (iter3 != null) {
          num2 = iter3.value;
        }
        if (num2 == null) {
          num2 = 100;
        }
        range = { min: 0, max: num2, now: iter2.value };
        obj13 = { style: items8 };
        items8 = [tmp.progressFill, ];
        const _HermesInternal = HermesInternal;
        let str5 = "";
        items8[1] = { width: "" + num + "%" };
        const obj14 = { width: "" + num + "%" };
        isFiniteResult = tmp26(tmp25, obj12);
      }
      items7[1] = isFiniteResult;
      tmp22Result3 = tmp22(tmp25, obj10);
    } else {
      tmp22Result3 = null;
    }
    items5[1] = tmp22Result3;
    obj6.children = items5;
    tmp29 = obj6;
  }
  const tmp22Result4 = c7(tmp23, tmp29);
  if (layout === WIDGET_BOTTOM_CONJURE_GRID) {
    gridItem = tmp.gridItem;
  } else {
    gridItem = tmp10 ? tmp.singleItem : tmp.doubleItem;
  }
  if (isSafeConjureItemUrlResult) {
    let plainString1 = resolvePlainString(fields.label);
    if (plainString1 == null) {
      plainString1 = resolvePlainString(fields.left_label);
    }
    if (plainString1 == null) {
      plainString1 = resolvePlainString(fields.sublabel);
    }
    if (plainString1 == null) {
      plainString1 = widgetName;
    }
    if (plainString1 == null) {
      plainString1 = value;
    }
    const obj15 = {
      style: gridItem,
      accessibilityRole: "link",
      accessibilityLabel: plainString1,
      onPress() {
          const obj = MaskedLinkUtils;
          const obj2 = { href, shouldConfirm: true };
          return obj.handleClick(obj2);
        },
      children: tmp22Result4
    };
    return closure_5(disableInteraction, obj15);
  } else {
    const obj16 = { style: gridItem, children: tmp22Result4 };
    return closure_5(closure_4, obj16);
  }
}
({ Pressable: c3, View: closure_4 } = react_native);
({ jsx: hasOwnProperty, Fragment: metroRequire, jsxs: metroImportDefault } = Fragment);
let createStyles = createStyles_mod;
let obj = { list: obj2, grid: obj3, gridRow: obj4, gridCell: { flex: 1, minWidth: 0 }, gridItem: obj5, gridThumbnail: obj6, doubleItem: obj7, doubleThumbnail: size, doubleProgressThumbnail: size1, singleItem: obj8, singleThumbnail: size2, singleSide: { maxWidth: "33%", flexShrink: 1 }, itemText: obj9, labels: obj10, progressContainer: size3, progressFill: obj11 };
obj2 = { gap: nativeDefault.space.PX_16 };
createStyles = createStyles.createStyles;
obj3 = { gap: nativeDefault.space.PX_16 };
obj4 = { flexDirection: "row", gap: nativeDefault.space.PX_16 };
obj5 = { gap: nativeDefault.space.PX_8 };
obj6 = { width: "100%", aspectRatio: 1, borderRadius: nativeDefault.radii.sm, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
obj7 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_16 };
size = { width: 40, height: 40, borderRadius: nativeDefault.radii.sm, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
size1 = { width: 48, height: 48, borderRadius: nativeDefault.radii.sm, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
obj8 = { flexDirection: "row", alignItems: "center", minHeight: 24, gap: nativeDefault.space.PX_8 };
size2 = { width: 24, height: 24, marginRight: nativeDefault.space.PX_8, borderRadius: nativeDefault.radii.sm, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
obj9 = { flex: 1, minWidth: 0, gap: nativeDefault.space.PX_4 };
obj10 = { flex: 1, minWidth: 0, gap: nativeDefault.space.PX_4 / 2 };
size3 = { width: "100%", height: 6, borderRadius: nativeDefault.radii.md, overflow: "hidden", backgroundColor: nativeDefault.colors.BACKGROUND_MOD_STRONG };
obj11 = { height: 6, borderRadius: nativeDefault.radii.md, backgroundColor: nativeDefault.colors.ICON_STRONG };
let closure_8 = createStyles(obj);
size = size_mod;
let result = size.fileFinishedImporting("modules/application_widget/native/UserProfileApplicationWidgetBottomConjureContentLayout.tsx");

export default function UserProfileApplicationWidgetBottomConjureContentLayout(widgetName) {
  let bottomConfig;
  let disableInteraction;
  let length;
  let numberFormat;
  let resolveFieldValue;
  ({ bottomConfig, resolveFieldValue: require, numberFormat: importDefault, disableInteraction } = widgetName);
  if (disableInteraction === undefined) {
    disableInteraction = false;
  }
  widgetName = widgetName.widgetName;
  let num;
  let tmp = closure_8();
  const gridRow = tmp;
  const layout = bottomConfig.layout;
  const components = bottomConfig.components;
  let obj = require("module_11084");
  const orderedConjureItemsResult = obj.orderedConjureItems(components);
  let obj2 = require("module_11084");
  const slots = obj2.conjureItemSlots(orderedConjureItemsResult);
  if (layout === require("ApplicationWidgetLayoutName").ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_GRID) {
    const grid = components.grid;
    let value;
    const _Number = Number;
    if (grid != null) {
      if (grid.fields.items_per_row != null) {
        value = iter.value;
      }
    }
    const _NumberResult = _Number(value);
    num = 2;
    if (2 !== _NumberResult) {
      let items = [];
      let num4 = 0;
      if (0 < orderedConjureItemsResult.length) {
        do {
          let arr = items.push(orderedConjureItemsResult.slice(num4, num4 + num));
          num4 = num4 + num;
          length = orderedConjureItemsResult.length;
        } while (num4 < length);
      }
      const obj3 = {
        style: tmp.grid,
        children: items.map((arr, index) => {
              let items;
              let obj = { style: gridRow.gridRow, children: items };
              items = [
                arr.map((fields) => {
                  let obj2;
                  const obj = { style: closure_1_4.gridCell, children: layout(ConjureContentItem, obj2) };
                  const key = fields.key;
                  obj2 = { layout, fields: fields.fields, slots, resolveFieldValue, numberFormat, disableInteraction, widgetName };
                  return layout(closure_4, obj, key);
                }),

              ];
              arr = arr.length < num;
              const tmp = metroImportDefault;
              const tmp2 = React3;
              if (arr) {
                const _Array = Array;
                let obj2 = { length: tmp3 - arr.length };
                arr = Array.from(obj2, (arg0, arg1) => {
                  const obj = { style: closure_1_4.gridCell };
                  return layout(closure_4, obj, "pad-" + arg1);
                });
              }
              items[1] = arr;
              return tmp(tmp2, obj, index);
            })
      };
      return layout(gridRow, obj3);
    }
    num = _NumberResult;
  } else {
    let tmp2 = layout;
    const tmp3 = gridRow;
    const obj4 = {
      style: tmp.list,
      children: orderedConjureItemsResult.map((fields) => {
          const obj = { layout, fields: fields.fields, slots, resolveFieldValue: require, numberFormat: importDefault, disableInteraction, widgetName };
          return hasOwnProperty(ConjureContentItem, obj, fields.key);
        })
    };
    return layout(gridRow, obj4);
  }
};
