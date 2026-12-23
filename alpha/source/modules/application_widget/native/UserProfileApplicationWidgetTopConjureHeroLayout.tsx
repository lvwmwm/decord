// Module ID: 15451
// Function ID: 15452
// Name: UserProfileApplicationWidgetTopConjureHeroLayout
// Dependencies: [19, 17, 21, 5398, 575, 15445, 11086, 15447, 6121, 15446, 5925, 2]
// Exports: default

// Module 15451 (UserProfileApplicationWidgetTopConjureHeroLayout)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import _mod11086 from "module_11086" /* 11086 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;

let closure_4;
let hasOwnProperty;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let size;
let size1;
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
const View = react_native.View;
({ jsx: closure_4, jsxs: hasOwnProperty } = Fragment);
let createStyles = createStyles_mod;
let obj = { root: obj2, heroRow: obj3, heroRowReverse: { flexDirection: "row-reverse" }, heroBanner: obj4, heroText: obj5, thumbnailSm: size, thumbnailLg: size1, thumbnailBanner: obj6 };
obj2 = { gap: nativeDefault.space.PX_12 };
createStyles = createStyles.createStyles;
obj3 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_16 };
obj4 = { flexDirection: "column", alignItems: "stretch", gap: nativeDefault.space.PX_16 };
obj5 = { flex: 1, minWidth: 0, gap: nativeDefault.space.PX_8 };
size = { width: 80, height: 80, borderRadius: nativeDefault.radii.sm, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
size1 = { width: 120, height: 120, borderRadius: nativeDefault.radii.sm, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
obj6 = { width: "100%", aspectRatio: 1.7777777777777777, borderRadius: nativeDefault.radii.sm, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
let closure_6 = createStyles(obj);
size = size_mod;
let result = size.fileFinishedImporting("modules/application_widget/native/UserProfileApplicationWidgetTopConjureHeroLayout.tsx");

export default function UserProfileApplicationWidgetTopConjureHeroLayout(resolveFieldValue) {
  let disableInteraction;
  let header;
  let heroBanner;
  let items1;
  let items2;
  let items3;
  let obj6;
  let thumbnailBanner;
  let tmp16;
  let tmp18Result;
  let topConfig;
  resolveFieldValue = resolveFieldValue.resolveFieldValue;
  ({ numberFormat: importDefault, disableInteraction } = resolveFieldValue);
  ({ header, topConfig } = resolveFieldValue);
  if (disableInteraction === undefined) {
    disableInteraction = false;
  }
  let flag = resolveFieldValue.showSkeletons;
  if (flag === undefined) {
    flag = false;
  }
  const widgetName = resolveFieldValue.widgetName;
  const tmp = closure_6();
  let obj = resolveFieldValue(disableInteraction[5]);
  const emojiOverflowStyle = obj.useEmojiOverflowStyle("heading-lg/medium");
  const obj2 = resolveFieldValue(disableInteraction[5]);
  const hero = topConfig.components.hero;
  let fields;
  const emojiOverflowStyle1 = obj2.useEmojiOverflowStyle("body-sm/normal");
  if (hero != null) {
    fields = hero.fields;
  }
  let str;
  if (fields != null) {
    let iter = fields.thumbnail_size;
    if (iter != null) {
      str = iter.value;
    }
  }
  if (str == null) {
    str = "lg";
  }
  let str2;
  if (fields != null) {
    if (fields.thumbnail_position != null) {
      str2 = iter2.value;
    }
  }
  if (str2 == null) {
    str2 = "right";
  }
  let thumbnail;
  if (fields != null) {
    thumbnail = fields.thumbnail;
  }
  let fieldValue = null;
  if (null != thumbnail) {
    const items = [tmp2(tmp3[6]).ResolvedValueType.MEDIA];
    fieldValue = resolveFieldValue(thumbnail, items);
  }
  let tmp9 = null != thumbnail;
  if (tmp9) {
    let tmp10 = null != fieldValue || flag;
    tmp9 = tmp10;
  }
  let title;
  if (fields != null) {
    title = fields.title;
  }
  function renderFieldText(caption, linkVariant) {
    if (null == caption) {
      return { kind: "none" };
    } else {
      const obj6 = _mod11086;
      const iter = obj6.resolveConjureTextField(caption, resolveFieldValue);
      const tmp10 = require;
      if (null == iter) {
        return flag ? { kind: "skeleton" } : { kind: "none" };
      } else {
        let formatResult;
        let result1;
        if (typeof iter.value === "number") {
          formatResult = importDefault.format(iter.value);
        } else {
          formatResult = iter.value;
        }
        const tmp10Result = tmp10(15447);
        if (disableInteraction) {
          let str2;
          const result = tmp10Result.parseApplicationWidgetTextToAST(formatResult);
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
          result1 = str2;
        } else {
          const obj = { linkVariant };
          result1 = tmp10Result.parseApplicationWidgetText(formatResult, obj);
        }
        return { kind: "text", content: result1 };
      }
    }
  }
  const renderFieldTextResult = renderFieldText(title, "heading-lg/medium");
  let caption;
  if (fields != null) {
    caption = fields.caption;
  }
  const renderFieldTextResult1 = renderFieldText(caption, "body-sm/normal");
  if ("banner" === str) {
    thumbnailBanner = tmp.thumbnailBanner;
  } else {
    thumbnailBanner = "sm" === str ? tmp.thumbnailSm : tmp.thumbnailLg;
  }
  if ("none" === renderFieldTextResult.kind) {
    if ("none" === renderFieldTextResult1.kind) {
      tmp16 = widgetName;
    }
  }
  if (!tmp9) {
    let tmp18Result2;
    if ("none" === renderFieldTextResult.kind) {
      tmp18Result2 = null;
    }
    return tmp18Result2;
  }
  const obj3 = { style: tmp.root, children: items1 };
  items1 = [header, ];
  if ("banner" === str) {
    heroBanner = tmp.heroBanner;
  } else {
    heroBanner = [tmp.heroRow, ];
    heroBanner[1] = "right" === str2 && tmp.heroRowReverse;
  }
  const obj4 = { style: heroBanner, children: items2 };
  if (tmp9) {
    let tmp21;
    if (null != fieldValue) {
      const obj5 = { source: obj6, style: thumbnailBanner, resizeMode: "cover", accessibilityLabel: tmp16 };
      obj6 = { uri: fieldValue.media.url };
      tmp21 = closure_4(require("FastImage"), obj5);
    } else {
      const obj7 = { style: thumbnailBanner };
      tmp21 = closure_4(tmp2(tmp3[9]).ImageSkeleton, obj7);
    }
    tmp9 = tmp21;
  }
  items2 = [tmp9, ];
  if ("none" !== renderFieldTextResult.kind) {
    let tmp25;
    let tmp28;
    const obj8 = { style: tmp.heroText, children: items3 };
    if ("text" === renderFieldTextResult.kind) {
      const obj9 = { variant: "heading-lg/medium", color: "text-default", lineClamp: 2, style: emojiOverflowStyle, children: renderFieldTextResult.content };
      tmp25 = closure_4(tmp2(tmp3[10]).Heading, obj9);
    } else {
      tmp25 = null;
      if ("skeleton" === renderFieldTextResult.kind) {
        tmp25 = closure_4(tmp2(tmp3[9]).TextSkeleton, { variant: "heading-lg/medium" });
      }
    }
    items3 = [tmp25, ];
    if ("text" === renderFieldTextResult1.kind) {
      const obj10 = { variant: "body-sm/normal", color: "text-subtle", lineClamp: 2, style: emojiOverflowStyle1, children: renderFieldTextResult1.content };
      tmp28 = closure_4(tmp2(tmp3[10]).Text, obj10);
    } else {
      tmp28 = null;
      if ("skeleton" === renderFieldTextResult1.kind) {
        tmp28 = closure_4(tmp2(tmp3[9]).TextSkeleton, { variant: "body-sm/normal" });
      }
    }
    items3[1] = tmp28;
    tmp18Result = tmp18(tmp19, obj8);
  } else {
    tmp18Result = null;
  }
  items2[1] = tmp18Result;
  items1[1] = closure_5(flag, obj4);
  tmp18Result2 = tmp18(tmp19, obj3);
};
