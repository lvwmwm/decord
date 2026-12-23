// Module ID: 15455
// Function ID: 15456
// Name: UserProfileApplicationWidgetBottomConjureContentLayout
// Dependencies: [19, 17, 21, 5398, 575, 15445, 11092, 11086, 15447, 15446, 5925, 6121, 8154, 2]
// Exports: default

// Module 15455 (UserProfileApplicationWidgetBottomConjureContentLayout)
import nativeDefault from "native" /* 575 */;
import MaskedLinkUtils from "MaskedLinkUtils" /* 8154 */;
import _mod11086 from "module_11086" /* 11086 */;
import ApplicationWidgetMarkupUtils from "ApplicationWidgetMarkupUtils" /* 15447 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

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
let size4;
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
function ConjureContentItem(showSkeletons) {
  let disableInteraction;
  let fields;
  let gridItem;
  let href;
  let items6;
  let items7;
  let items8;
  let layout;
  let obj15;
  let obj4;
  let plainString;
  let range;
  let resolveFieldValue;
  let singleThumbnail;
  let slots;
  let tmp33;
  ({ layout, fields } = showSkeletons);
  ({ slots, resolveFieldValue } = showSkeletons);
  ({ numberFormat: dependencyMap, disableInteraction } = showSkeletons);
  showSkeletons = showSkeletons.showSkeletons;
  const widgetName = showSkeletons.widgetName;
  let c7;
  let c8;
  const tmp = c8();
  const tmp2 = fields;
  let obj = fields(15445);
  let closure_5 = obj.useEmojiOverflowStyle("body-sm/normal");
  let obj2 = fields(15445);
  let closure_6 = obj2.useEmojiOverflowStyle("body-xs/normal");
  const WIDGET_BOTTOM_CONJURE_SINGLE_LINE_LIST = fields(11092).ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_SINGLE_LINE_LIST;
  const WIDGET_BOTTOM_CONJURE_GRID = fields(11092).ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_GRID;
  const url = fields.url;
  const items = [fields(11086).ResolvedValueType.STRING];
  let iter = resolveFieldValue(url, items);
  let value;
  if (iter != null) {
    value = iter.value;
  }
  c7 = value;
  let isSafeConjureItemUrlResult = !disableInteraction;
  if (isSafeConjureItemUrlResult) {
    let tmp2Result = tmp2(11086);
    isSafeConjureItemUrlResult = tmp2Result.isSafeConjureItemUrl(value);
  }
  c8 = isSafeConjureItemUrlResult;
  let fieldValue = null;
  if (slots.has("thumbnail")) {
    const thumbnail = fields.thumbnail;
    const items1 = [tmp2(11086).ResolvedValueType.MEDIA];
    fieldValue = resolveFieldValue(thumbnail, items1);
  }
  const current = fields.current;
  const items2 = [tmp2(11086).ResolvedValueType.NUMBER];
  const iter2 = resolveFieldValue(current, items2);
  const max = fields.max;
  const items3 = [tmp2(11086).ResolvedValueType.NUMBER];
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
          let tmp2Result2 = tmp2(11086);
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
    let tmp13;
    if (null != fieldValue) {
      let obj3 = { source: obj4, style: singleThumbnail, resizeMode: "cover" };
      obj4 = { uri: fieldValue.media.url };
      tmp13 = closure_5(resolveFieldValue(6121), obj3);
    } else if (showSkeletons) {
      const obj5 = { style: singleThumbnail };
      tmp13 = closure_5(tmp2(15446).ImageSkeleton, obj5);
    } else if (layout === WIDGET_BOTTOM_CONJURE_GRID) {
      const obj6 = { style: tmp.gridThumbnailSpacer };
      tmp13 = closure_5(showSkeletons, obj6);
    } else {
      tmp13 = null;
      if (layout === WIDGET_BOTTOM_CONJURE_SINGLE_LINE_LIST) {
        let tmp15 = showSkeletons;
        const obj7 = { style: tmp.singleThumbnailSpacer };
        tmp13 = closure_5(showSkeletons, obj7);
      }
    }
    tmp12 = tmp13;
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
      const obj = _mod11086;
      const iter = obj.resolveConjureTextField(fields[label], resolveFieldValue);
      if (null == iter) {
        let tmp15 = null;
        if (showSkeletons) {
          const obj2 = { variant: str };
          tmp15 = hasOwnProperty(tmp2(15446).TextSkeleton, obj2);
        }
        return tmp15;
      } else {
        let formatResult;
        let str3;
        if (typeof iter.value === "number") {
          formatResult = dependencyMap.format(iter.value);
        } else {
          formatResult = iter.value;
        }
        if (!c8) {
          let result;
          const tmp7 = disableInteraction;
          if (!tmp7) {
            const obj3 = { linkVariant: str };
            const tmp2Result = ApplicationWidgetMarkupUtils;
            result = tmp2Result.parseApplicationWidgetText(formatResult, obj3);
          }
          const obj4 = { variant: str, color: str5, lineClamp: 1, style: "label" === label ? hasOwnProperty : closure_6, children: result };
          str5 = "text-link";
          const Text = tmp2(5925).Text;
          const tmp13 = hasOwnProperty;
          if (!tmp6) {
            let str6 = "text-subtle";
            if ("label" === label) {
              str6 = "text-default";
            }
            str5 = str6;
          }
          return tmp13(Text, obj4);
        }
        const tmp2Result2 = ApplicationWidgetMarkupUtils;
        const result1 = tmp2Result2.parseApplicationWidgetTextToAST(formatResult);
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
  let tmp26Result = null != renderLabelResult || null != renderLabelResult1;
  function resolvePlainString(label) {
    if (null == label) {
      return null;
    } else {
      const obj4 = _mod11086;
      const iter = obj4.resolveConjureTextField(label, resolveFieldValue);
      const tmp6 = require;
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
        const tmp6Result = tmp6(15447);
        const result = tmp6Result.parseApplicationWidgetTextToAST(formatResult);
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
  const obj8 = { children: null };
  const tmp27 = closure_6;
  if (layout === WIDGET_BOTTOM_CONJURE_SINGLE_LINE_LIST) {
    const items4 = [tmp12, , , ];
    let tmp34 = null != renderLabelResult2;
    if (tmp34) {
      const obj9 = { style: tmp.singleSide, children: renderLabelResult2 };
      tmp34 = closure_5(showSkeletons, obj9);
    }
    items4[1] = tmp34;
    const obj10 = { style: tmp.labels, children: renderLabelResult };
    items4[2] = closure_5(showSkeletons, obj10);
    let tmp37Result = null != renderLabelResult3;
    const tmp37 = closure_5;
    const tmp38 = showSkeletons;
    if (tmp37Result) {
      const obj11 = { style: tmp.singleSide, children: renderLabelResult3 };
      tmp37Result = tmp37(tmp38, obj11);
    }
    items4[3] = tmp37Result;
    obj8.children = items4;
    tmp33 = obj8;
  } else {
    let tmp26Result3;
    const items5 = [tmp12, ];
    if (tmp26Result) {
      const obj12 = { style: tmp.itemText, children: items7 };
      if (tmp26Result) {
        const obj13 = { style: tmp.labels, children: items6 };
        items6 = [renderLabelResult, renderLabelResult1];
        tmp26Result = tmp26(tmp29, obj13);
      }
      items7 = [tmp26Result, ];
      if (isFiniteResult) {
        const obj14 = { style: tmp.progressContainer, accessibilityRole: "progressbar", accessibilityLabel: plainString, accessibilityValue: range, children: closure_5(showSkeletons, obj15) };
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
        obj15 = { style: items8 };
        items8 = [tmp.progressFill, ];
        const _HermesInternal = HermesInternal;
        let str5 = "";
        items8[1] = { width: "" + num + "%" };
        const obj16 = { width: "" + num + "%" };
        isFiniteResult = tmp30(tmp29, obj14);
      }
      items7[1] = isFiniteResult;
      tmp26Result3 = tmp26(tmp29, obj12);
    } else {
      tmp26Result3 = null;
    }
    items5[1] = tmp26Result3;
    obj8.children = items5;
    tmp33 = obj8;
  }
  const tmp26Result4 = c7(tmp27, tmp33);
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
    const obj17 = {
      style: gridItem,
      accessibilityRole: "link",
      accessibilityLabel: plainString1,
      onPress() {
          const obj = MaskedLinkUtils;
          const obj2 = { href, shouldConfirm: true };
          return obj.handleClick(obj2);
        },
      children: tmp26Result4
    };
    return closure_5(disableInteraction, obj17);
  } else {
    const obj18 = { style: gridItem, children: tmp26Result4 };
    return closure_5(showSkeletons, obj18);
  }
}
({ Pressable: c3, View: closure_4 } = react_native);
({ jsx: hasOwnProperty, Fragment: metroRequire, jsxs: metroImportDefault } = Fragment);
let createStyles = createStyles_mod;
let obj = { list: obj2, grid: obj3, gridRow: obj4, gridCell: { flex: 1, minWidth: 0 }, gridItem: obj5, gridThumbnail: obj6, gridThumbnailSpacer: { width: "100%", aspectRatio: 1 }, doubleItem: obj7, doubleThumbnail: size, doubleProgressThumbnail: size1, singleItem: obj8, singleThumbnail: size2, singleThumbnailSpacer: size3, singleSide: { maxWidth: "33%", flexShrink: 1 }, itemText: obj9, labels: obj10, progressContainer: size4, progressFill: obj11 };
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
size3 = { width: 24, height: 24, marginRight: nativeDefault.space.PX_8 };
obj9 = { flex: 1, minWidth: 0, gap: nativeDefault.space.PX_4 };
obj10 = { flex: 1, minWidth: 0, gap: nativeDefault.space.PX_4 / 2 };
size4 = { width: "100%", height: 6, borderRadius: nativeDefault.radii.md, overflow: "hidden", backgroundColor: nativeDefault.colors.BACKGROUND_MOD_STRONG };
obj11 = { height: 6, borderRadius: nativeDefault.radii.md, backgroundColor: nativeDefault.colors.ICON_STRONG };
let closure_8 = createStyles(obj);
size = size_mod;
let result = size.fileFinishedImporting("modules/application_widget/native/UserProfileApplicationWidgetBottomConjureContentLayout.tsx");

export default function UserProfileApplicationWidgetBottomConjureContentLayout(showSkeletons) {
  let bottomConfig;
  let disableInteraction;
  let length;
  let numberFormat;
  let resolveFieldValue;
  ({ bottomConfig, resolveFieldValue } = showSkeletons);
  ({ numberFormat: importDefault, disableInteraction } = showSkeletons);
  if (disableInteraction === undefined) {
    disableInteraction = false;
  }
  let flag = showSkeletons.showSkeletons;
  if (flag === undefined) {
    flag = false;
  }
  const widgetName = showSkeletons.widgetName;
  let slots;
  let num;
  let tmp = num();
  const gridRow = tmp;
  const layout = bottomConfig.layout;
  const components = bottomConfig.components;
  let tmp2 = resolveFieldValue;
  const tmp3 = disableInteraction;
  let obj = resolveFieldValue(disableInteraction[7]);
  const visibleConjureItemsResult = obj.visibleConjureItems(components, resolveFieldValue, flag);
  if (0 === visibleConjureItemsResult.length) {
    return null;
  } else {
    const tmp2Result = tmp2(tmp3[7]);
    slots = tmp2Result.visibleConjureItemSlots(visibleConjureItemsResult, resolveFieldValue, flag);
    if (layout === tmp2(tmp3[6]).ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_GRID) {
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
        if (0 < visibleConjureItemsResult.length) {
          do {
            let arr = items.push(visibleConjureItemsResult.slice(num4, num4 + num));
            num4 = num4 + num;
            length = visibleConjureItemsResult.length;
          } while (num4 < length);
        }
        let obj2 = {
          style: tmp.grid,
          children: items.map((arr, index) => {
                  let items;
                  let showSkeletons;
                  let obj = { style: gridRow.gridRow, children: items };
                  items = [
                    arr.map((fields) => {
                      let obj2;
                      const obj = { style: closure_1_5.gridCell, children: closure_5(ConjureContentItem, obj2) };
                      const key = fields.key;
                      obj2 = { layout, fields: fields.fields, slots, resolveFieldValue, numberFormat, disableInteraction, showSkeletons, widgetName };
                      return closure_5(widgetName, obj, key);
                    }),

                  ];
                  arr = arr.length < num;
                  const tmp = metroImportDefault;
                  const tmp2 = React3;
                  if (arr) {
                    const _Array = Array;
                    let obj2 = { length: tmp3 - arr.length };
                    arr = Array.from(obj2, (arg0, arg1) => {
                      const obj = { style: closure_1_5.gridCell };
                      return closure_5(widgetName, obj, "pad-" + arg1);
                    });
                  }
                  items[1] = arr;
                  return tmp(tmp2, obj, index);
                })
        };
        return gridRow(widgetName, obj2);
      }
      num = _NumberResult;
    } else {
      const obj3 = {
        style: tmp.list,
        children: visibleConjureItemsResult.map((fields) => {
              const obj = { layout, fields: fields.fields, slots, resolveFieldValue, numberFormat: importDefault, disableInteraction, showSkeletons: flag, widgetName };
              return hasOwnProperty(ConjureContentItem, obj, fields.key);
            })
      };
      return gridRow(widgetName, obj3);
    }
  }
};
