// Module ID: 19435
// Function ID: 19436
// Name: ConjurePublishChangesSheet
// Dependencies: [5, 19, 17, 21, 12684, 8947, 6040, 6879, 17952, 11173, 1114, 4434, 5299, 575, 5827, 7884, 5736, 19419, 8950, 5818, 10955, 19434, 5854, 671, 7692, 5841, 7776, 7719, 2]
// Exports: default

// Module 19435 (ConjurePublishChangesSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl6 from "intl" /* 1114 */;
import _modDef4434 from "module_4434" /* 4434 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import Text_Text from "Text/Text" /* 5827 */;
import CircleInformationIcon from "CircleInformationIcon" /* 6040 */;
import ImageIcon from "ImageIcon" /* 6879 */;
import TagIcon from "TagIcon" /* 8947 */;
import ShieldIcon from "ShieldIcon" /* 11173 */;
import conjurePublishIncludeIcons from "conjurePublishIncludeIcons" /* 12684 */;
import ImageTextIcon from "ImageTextIcon" /* 17952 */;
import showConjurePublishSheet from "showConjurePublishSheet" /* 19419 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5299 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c4, c5, closure_2, group;

let metroImportDefault;
let metroRequire;
let obj4;
let obj5;
let obj6;
let obj7;
function ChangeRow(change) {
  let ICON_DEFAULT;
  let found;
  let items1;
  change = change.change;
  const tmp = closure_10();
  obj = { style: tmp.row, accessible: true, accessibilityLabel: found.join(", "), children: items1 };
  items = [, ];
  ({ label: arr[0], detail: arr[1] } = change);
  const tmp3 = obj[change.icon];
  found = items.filter(Boolean);
  const colors = nativeDefault.colors;
  const tmp4 = metroImportDefault;
  const tmp5 = View;
  if ("cant_add" === change.group) {
    ICON_DEFAULT = colors.ICON_SUBTLE;
  } else {
    ICON_DEFAULT = colors.ICON_DEFAULT;
  }
  items1 = [metroRequire(tmp3, { size: "refresh_sm", color: ICON_DEFAULT }), , ];
  let str = "text-default";
  const Text = Text_Text.Text;
  if ("cant_add" === change.group) {
    str = "text-subtle";
  }
  const obj2 = { variant: "body-md/medium", color: str, style: tmp.label, children: change.label };
  items1[1] = metroRequire(Text, obj2);
  let tmp6Result = null;
  if (null != change.detail) {
    const obj3 = { variant: "body-xs/normal", color: "text-subtle", style: tmp.label, children: change.detail };
    tmp6Result = tmp6(Text_Text.Text, obj3);
  }
  items1[2] = tmp6Result;
  return tmp4(tmp5, obj);
}
function closeSheet() {
  obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet(showConjurePublishSheet.CONJURE_PUBLISH_CHANGES_SHEET_KEY);
}
const View = react_native.View;
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
let obj = { name: TagIcon.TagIcon, description: CircleInformationIcon.CircleInformationIcon, icon: ImageIcon.ImageIcon, cover: ImageTextIcon.ImageTextIcon, permission: ShieldIcon.ShieldIcon };
const merged = Object.assign(conjurePublishIncludeIcons.INCLUDE_ICONS);
let obj2 = {
  group: "added",
  label() {
    const intl = intl6.intl;
    return intl.string(_modDef4434.X26fLM);
  },
  color: "text-feedback-positive"
};
let items = [
  obj2,
  {
    group: "modified",
    label() {
      const intl = intl6.intl;
      return intl.string(_modDef4434.A7KWfD);
    },
    color: "text-subtle"
  },
  {
    group: "removed",
    label() {
      const intl = intl6.intl;
      return intl.string(_modDef4434.XhxiEn);
    },
    color: "text-feedback-critical"
  },
  {
    group: "cant_add",
    label() {
      const intl = intl6.intl;
      return intl.string(_modDef4434.TK2mQq);
    },
    color: "text-feedback-warning"
  }
];
let createStyles = createStyles_mod;
let obj3 = { section: obj4, rows: obj5, row: obj6, label: { flexShrink: 1 }, summary: obj7 };
obj4 = { gap: nativeDefault.space.PX_8 };
createStyles = createStyles.createStyles;
obj5 = { borderRadius: nativeDefault.radii.lg, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
obj6 = { flexDirection: "row", alignItems: "center", minHeight: nativeDefault.space.PX_48, paddingHorizontal: nativeDefault.space.PX_12, paddingVertical: nativeDefault.space.PX_8, gap: nativeDefault.space.PX_12 };
obj7 = { gap: nativeDefault.space.PX_8, padding: nativeDefault.space.PX_12 };
let closure_10 = createStyles(obj3);
createStyles = createStyles_mod;
let closure_11 = createStyles.createStyles((arg0) => {
  obj = { content: { gap: nativeDefault.space.PX_24, paddingBottom: arg0 + nativeDefault.space.PX_32 }, fade: { height: nativeDefault.space.PX_16 }, footer: { backgroundColor: nativeDefault.colors.MOBILE_FLOATING_ACCESSORY_BACKGROUND, paddingHorizontal: nativeDefault.space.PX_16, paddingBottom: nativeDefault.space.PX_16 } };
  ({ gap: nativeDefault.space.PX_24, paddingBottom: arg0 + nativeDefault.space.PX_32 });
  ({ height: nativeDefault.space.PX_16 });
  ({ backgroundColor: nativeDefault.colors.MOBILE_FLOATING_ACCESSORY_BACKGROUND, paddingHorizontal: nativeDefault.space.PX_16, paddingBottom: nativeDefault.space.PX_16 });
  return obj;
});
const result = size.fileFinishedImporting("modules/conjure/publish/native/ConjurePublishChangesSheet.tsx");

export default function ConjurePublishChangesSheet(projectId) {
  let Button;
  let closure_0;
  let closure_6;
  let closure_7;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let items1;
  let items3;
  let items4;
  let items5;
  let mapped;
  let obj10;
  let obj11;
  let obj6;
  let obj8;
  let onLayout;
  let publishOptions;
  let ref;
  let summaryItems;
  let tmp18Result;
  obj = function _handlePublish() {
    obj = _asyncToGenerator(async (arg0, value) => {
      let c0;
      let c1;
      let pendingBotPermissions;
      let setState;
      function allowBotPermissions(id, pendingBotPermissions) {
        const f148764 = (arg0, arg1) => {
          const timeout = setTimeout(() => {
            const error = new Error("Timed out allowing bot permissions");
            return closure_0(error);
          }, 20000);
        };
        items = [, ];
        obj = viewMounts(closure_1_2[15]);
        items[0] = obj.approveConjureBotPermissions(id, pendingBotPermissions);
        items[1] = new Promise(f148764);
        new Promise(f148764);
        const raceResult = race(items);
        return raceResult.finally(() => clearTimeout(closure_0));
      }
      if (c5 === 2) {
        c5 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "JSON", done: "+95" };
        }
      } else {
        let c3;
        try {
          let removedAppChannelIds;
          c5 = 2;
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              let viewMounts;
              removedAppChannelIds = undefined;
              const tmp72 = disabled;
              if (!tmp72) {
                const usePublishReviewStatus6 = setState(closure_2[17]).usePublishReviewStatus;
                if (null == usePublishReviewStatus6.getState()[projectId]) {
                  const usePublishReviewStatus7 = setState(closure_2[17]).usePublishReviewStatus;
                  const obj4 = {};
                  obj4[projectId] = "starting";
                  usePublishReviewStatus7.setState(obj4);
                  closure_1_13();
                  ({ pendingBotPermissions, viewPlacement: c0, removedAppChannelIds: c1 } = conjurePublishChanges);
                  c3 = 2;
                  if (null != pendingBotPermissions) {
                    c3 = 3;
                    setState = allowBotPermissions(projectId, pendingBotPermissions);
                    c4 = 4;
                    c5 = 1;
                    const obj5 = { value: setState, done: false };
                    return obj5;
                  } else {
                    const tmp51 = setState(closure_2[20]);
                    setState = closure_129_2;
                    let tmp55;
                    const runConjurePublishAction = tmp51.runConjurePublishAction;
                    if (null != viewMounts) {
                      const obj6 = { viewMounts, removedAppChannelIds };
                      tmp55 = obj6;
                    }
                    setState = runConjurePublishAction(tmp52, tmp53, setState, tmp55);
                    c4 = 5;
                    c5 = 1;
                    const obj7 = { value: setState, done: false };
                    return obj7;
                  }
                }
              }
            }
          } else if (1 === c4) {
            c3 = 0;
            const usePublishReviewStatus5 = setState(closure_2[17]).usePublishReviewStatus;
            const obj8 = {};
            obj8[closure_129_1] = undefined;
            setState = usePublishReviewStatus5.setState(obj8);
            throw closure_2;
          } else {
            if (2 === c4) {
              c3 = 1;
              const platform2 = closure_129_2.platform;
              setState = platform2.showError;
              const intl2 = setState(closure_2[10]).intl;
              setState(intl2.string(removedAppChannelIds(closure_2[11]).gMWZeG));
            } else if (3 === c4) {
              const platform = closure_129_2.platform;
              const showError = platform.showError;
              const intl = setState(closure_2[10]).intl;
              showError(intl.string(removedAppChannelIds(closure_2[11])["Cf+Xxg"]));
              c3 = 0;
              const usePublishReviewStatus3 = setState(closure_2[17]).usePublishReviewStatus;
              const obj9 = {};
              obj9[closure_129_1] = undefined;
              setState = usePublishReviewStatus3.setState(obj9);
              c5 = 3;
              const obj10 = { value: undefined, done: true };
              return obj10;
            } else if (4 === c4) {
              if (arg0 === 1) {
                c5 = 3;
                throw value;
              } else if (arg0 === 2) {
                c3 = 0;
                const usePublishReviewStatus2 = setState(closure_2[17]).usePublishReviewStatus;
                const obj11 = {};
                obj11[closure_129_1] = undefined;
                usePublishReviewStatus2.setState(obj11);
                c5 = 3;
                const obj12 = { value, done: true };
                return obj12;
              } else {
                c3 = 2;
              }
            } else if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              const usePublishReviewStatus = setState(closure_2[17]).usePublishReviewStatus;
              obj = {};
              obj[closure_129_1] = undefined;
              usePublishReviewStatus.setState(obj);
              c5 = 3;
              const obj13 = { value, done: true };
              return obj13;
            } else {
              c3 = 1;
            }
            c3 = 0;
            const usePublishReviewStatus4 = setState(closure_2[17]).usePublishReviewStatus;
            setState = usePublishReviewStatus4.setState;
            const obj14 = {};
            obj14[closure_129_1] = undefined;
            setState(obj14);
          }
          c5 = 3;
          return { value: "JSON", done: "+95" };
        } catch (tmp65) {
          closure_2 = tmp65;
          if (0 === c3) {
            c5 = 3;
            throw tmp65;
          } else if (1 === c3) {
            c4 = 1;
          } else if (2 === c3) {
            c4 = 2;
          } else {
            c4 = 3;
          }
        }
      }
    });
    return obj(...arguments);
  };
  let tmp = projectId;
  const tmp2 = publishOptions;
  const tmp3 = projectId(publishOptions[18])();
  const height = tmp3.height;
  let num = 0;
  ({ ref, onLayout } = tmp3);
  let tmp4 = closure_11;
  if (undefined !== height) {
    num = height;
  }
  const tmp4Result = tmp4(num);
  obj = require("useToken");
  const token = obj.useToken(tmp(tmp2[13]).colors.MOBILE_FLOATING_ACCESSORY_BACKGROUND);
  let tmp8 = closure_10();
  _require = tmp8;
  let intl = require("intl").intl;
  const stringResult = intl.string(tmp(tmp2[11]).oJcffl);
  projectId = projectId.projectId;
  publishOptions = projectId.publishOptions;
  const entryPoint = projectId.entryPoint;
  const tmp10 = tmp(tmp2[20])(projectId, publishOptions);
  let obj2 = require("conjurePublishChanges");
  const conjurePublishChanges = obj2.useConjurePublishChanges(projectId);
  let closure_5 = tmp12;
  items = [tmp12];
  const effect = conjurePublishChanges.useEffect(() => {
    const tmp = closure_5;
    if (!tmp) {
      obj = ActionSheetActionCreatorsDefault;
      obj.hideActionSheet(showConjurePublishSheet.CONJURE_PUBLISH_CHANGES_SHEET_KEY);
    }
  }, items);
  if (null != tmp10 && conjurePublishChanges.listed) {
    ({ changes: closure_6, summaryItems, appChannelsLimitCaption: closure_7 } = conjurePublishChanges);
    const tmp6Result = require("showConjurePublishSheet");
    const hasReviewableChangesResult = tmp6Result.hasReviewableChanges(conjurePublishChanges);
    let tmp16 = hasReviewableChangesResult;
    if (!tmp16) {
      let tmp17 = "up_to_date" !== tmp10.state;
      if (tmp17) {
        tmp17 = "auto_synced" !== tmp10.state;
      }
      tmp16 = tmp17;
    }
    const disabled = tmp10.disabled;
    let obj3 = { pointerEvents: "none", colors: items1, style: tmp4Result.fade };
    const tmpResult = tmp(tmp2[22]);
    let obj5 = tmp(tmp2[23])(token);
    items1 = [, ];
    const alphaResult = obj5.alpha(0);
    items1[0] = alphaResult.hex();
    items1[1] = token;
    const items2 = [closure_6(tmpResult, obj3), ];
    let obj4 = { bottom: true, style: tmp4Result.footer, children: tmp20(tmp19, obj6) };
    obj6 = { ref, onLayout, children: tmp20(Button, obj8) };
    const SafeAreaPaddingView = tmp6(tmp2[24]).SafeAreaPaddingView;
    let str3 = "secondary";
    Button = tmp6(tmp2[25]).Button;
    if (tmp16) {
      str3 = "primary";
    }
    let obj7 = { pointerEvents: "box-none", children: items2 };
    obj8 = {
      variant: str3,
      text: intl2.string(tmp(tmp2[11]).OHxDZh),
      disabled,
      onPress: function handlePublish() {
          return obj(...arguments);
        }
    };
    intl2 = tmp6(tmp2[10]).intl;
    items2[1] = closure_6(SafeAreaPaddingView, obj4);
    let obj9 = { startExpanded: true, header: tmp20(tmp6(tmp2[27]).BottomSheetTitleHeader, obj10), dismissAccessibilityLabel: stringResult, footer: tmp18Result, children: tmp18(tmp19, obj11) };
    tmp18Result = closure_7(closure_5, obj7);
    const ActionSheet = tmp6(tmp2[26]).ActionSheet;
    obj10 = { title: stringResult };
    obj11 = { style: tmp4Result.content, children: items3 };
    let tmp20Result = null;
    if (!hasReviewableChangesResult) {
      tmp20Result = null;
      if (!(summaryItems.length > 0 || conjurePublishChanges.summaryLoading)) {
        let obj12 = { variant: "body-md/normal", color: "text-subtle", children: intl3.string(tmp(tmp2[11]).zujdWF) };
        const Text = tmp6(tmp2[14]).Text;
        intl3 = tmp6(tmp2[10]).intl;
        tmp20Result = tmp20(Text, obj12);
      }
    }
    items3 = [tmp20Result, , ];
    let tmp18Result2 = null;
    if (summaryItems.length > 0 || conjurePublishChanges.summaryLoading) {
      let obj13 = { style: tmp8.section, children: items4 };
      let obj14 = { variant: "body-sm/medium", color: "text-subtle", children: intl4.string(tmp(tmp2[11]).wwaNfN) };
      let Heading = tmp6(tmp2[14]).Heading;
      intl4 = tmp6(tmp2[10]).intl;
      items4 = [tmp20(Heading, obj14), ];
      const obj15 = { style: items5, children: mapped };
      items5 = [, ];
      ({ rows: arr6[0], summary: arr6[1] } = tmp8);
      if (summaryItems.length > 0) {
        mapped = summaryItems.map((children, index) => {
          obj = { variant: "body-md/normal", color: "text-default", children };
          return closure_6(closure_0(publishOptions[14]).Text, obj, index);
        });
      } else {
        const obj16 = { variant: "body-sm/normal", color: "text-subtle", accessibilityLiveRegion: "polite", children: intl5.string(tmp(tmp2[11]).aXnW9Z) };
        const Text2 = tmp6(tmp2[14]).Text;
        intl5 = tmp6(tmp2[10]).intl;
        mapped = tmp20(Text2, obj16);
      }
      items4[1] = closure_6(closure_5, obj15);
      tmp18Result2 = tmp18(tmp19, obj13);
    }
    items3[1] = tmp18Result2;
    items3[2] = obj.map((group) => {
      let color;
      let label;
      group = group.group;
      ({ label, color } = group);
      const found = closure_6.filter((group) => group.group === group);
      let tmp = null;
      if (0 !== found.length) {
        const obj2 = { style: closure_0.section, children: items };
        const obj3 = { variant: "body-sm/medium", color, children: label() };
        const Heading = Text_Text.Heading;
        items = [metroRequire(Heading, obj3), , ];
        const obj4 = {
          style: closure_0.rows,
          children: found.map((change) => {
              obj = { change };
              return closure_1_6(closure_1_12, obj, change.key);
            })
        };
        items[1] = metroRequire(View, obj4);
        let tmp7Result = null;
        const tmp4 = metroImportDefault;
        const tmp5 = View;
        const tmp7 = metroRequire;
        const tmp8 = require;
        if ("cant_add" === group) {
          tmp7Result = null;
          if (null != closure_7) {
            obj = { variant: "body-xs/normal", color: "text-feedback-warning", children: tmp2 };
            tmp7Result = tmp7(tmp8(5827).Text, obj);
          }
        }
        items[2] = tmp7Result;
        tmp = tmp4(tmp5, obj2, group);
      }
      return tmp;
    });
    return closure_6(ActionSheet, obj9);
  } else {
    return null;
  }
};
