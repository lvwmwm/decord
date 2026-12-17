// Module ID: 10912
// Function ID: 10913
// Name: ConjureRemixSheet
// Dependencies: [5, 32, 19, 17, 21, 5315, 575, 10913, 10917, 10918, 1661, 8963, 10914, 5755, 10920, 10944, 1114, 4454, 10946, 10972, 5872, 10973, 6954, 6916, 7794, 10974, 7710, 5860, 7737, 5846, 10983, 7055, 5496, 7033, 6942, 6793, 7031, 7034, 6055, 10981, 2]
// Exports: default

// Module 10912 (ConjureRemixSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import _mod1661 from "module_1661" /* 1661 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5755 */;
import timing_timing from "timing/timing" /* 5872 */;
import AppsIcon from "AppsIcon" /* 6916 */;
import TableRowIcon4 from "TableRowIcon" /* 6954 */;
import ConjureRemix from "ConjureRemix" /* 10914 */;
import conjureCopyDefaultNameDefault from "conjureCopyDefaultName" /* 10917 */;
import openConjureDestination from "openConjureDestination" /* 10920 */;
import ConjureServerPickerSheetDefault from "ConjureServerPickerSheet" /* 10973 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5315 */;
import size from "module_2" /* 2 */;

let set;

let metroImportAll;
let metroImportDefault;
const View = react_native.View;
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
const ConjureRemixSheet_str = "ConjureRemixSheet";
const ConjureRemixServerSheet = "ConjureRemixServerSheet";
let closure_11 = createStyles.createStyles((arg0) => {
  const obj = { list: { gap: nativeDefault.space.PX_24, paddingBottom: arg0 + nativeDefault.space.PX_24 }, footer: { backgroundColor: nativeDefault.colors.MOBILE_ACTIONSHEET_BACKGROUND, paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_16 }, footerBody: { gap: nativeDefault.space.PX_16 }, permissions: { gap: nativeDefault.space.PX_8 }, permissionsScreen: { gap: nativeDefault.space.PX_16, paddingBottom: arg0 + nativeDefault.space.PX_24 }, progressScreen: { paddingBottom: arg0 + nativeDefault.space.PX_24 } };
  ({ gap: nativeDefault.space.PX_24, paddingBottom: arg0 + nativeDefault.space.PX_24 });
  ({ backgroundColor: nativeDefault.colors.MOBILE_ACTIONSHEET_BACKGROUND, paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_16 });
  ({ gap: nativeDefault.space.PX_16 });
  ({ gap: nativeDefault.space.PX_8 });
  ({ gap: nativeDefault.space.PX_16, paddingBottom: arg0 + nativeDefault.space.PX_24 });
  ({ paddingBottom: arg0 + nativeDefault.space.PX_24 });
  return obj;
});
let closure_12 = { code: "(function ConjureRemixSheetTsx1(){let[slideOffset,SLIDE_DISTANCE]=this.__closure;return{opacity:1-Math.abs(slideOffset.get())/SLIDE_DISTANCE,transform:[{translateX:slideOffset.get()}]};})" };
let result = size.fileFinishedImporting("modules/conjure/remix/native/ConjureRemixSheet.tsx");

export default function ConjureRemixSheet(project) {
  let BottomSheetTitleHeader;
  let SafeAreaPaddingView;
  let TableRow;
  let TableRowIcon2;
  let TableRowIcon3;
  let _undefined;
  let c9;
  let destinationGuild;
  let formatToPlainString;
  let formatToPlainString2;
  let height;
  let intl10;
  let intl11;
  let intl12;
  let intl15;
  let intl16;
  let intl17;
  let intl18;
  let intl19;
  let intl6;
  let intl8;
  let items10;
  let items11;
  let items12;
  let items13;
  let items8;
  let loading;
  let name;
  let obj12;
  let obj13;
  let obj15;
  let obj16;
  let obj20;
  let obj26;
  let obj33;
  let obj37;
  let obj41;
  let obj43;
  let obj5;
  let obj6;
  let obj8;
  let obj9;
  let onLayout;
  let permissions;
  let prop;
  let prop1;
  let ref;
  let setDestination;
  let str6;
  let title;
  let tmp11;
  let tmp17;
  let tmp18;
  let tmp19;
  let tmp45;
  let tmp46;
  let tmp61Result3;
  let y16i9W;
  project = project.project;
  let str = project.mode;
  if (str === undefined) {
    str = "copy";
  }
  const onRemixed = project.onRemixed;
  const shareTicket = project.shareTicket;
  setDestination = undefined;
  let first;
  c9 = undefined;
  let memo;
  let onPress;
  let closure_14;
  let phase;
  let c16;
  let stringResult1;
  let id;
  let closure_19;
  let closure_20;
  const tmp = onRemixed;
  let tmp2 = shareTicket;
  const tmp3 = onRemixed(shareTicket[7])(project, project.currentGuildId, "ConjureRemixSheet");
  const guilds = tmp3.guilds;
  ({ destinationGuild, setDestination } = tmp3);
  let obj = first;
  const changesType = tmp3.changesType;
  let tmp4 = setDestination(first.useState(str), 2);
  first = tmp4[0];
  let closure_6 = tmp4[1];
  const tmp6 = setDestination(first.useState(() => conjureCopyDefaultNameDefault(project.name)), 2);
  const str2 = tmp6[0];
  const tmp7 = tmp6[1];
  const tmp8 = setDestination(first.useState(false), 2);
  let closure_8 = tmp8[1];
  const first1 = tmp8[0];
  [tmp11, c9] = setDestination(first.useState(null), 2);
  const tmp10 = setDestination(first.useState(null), 2);
  ({ permissions, loading } = onRemixed(shareTicket[9])(project.id));
  const tmp12 = onRemixed(shareTicket[9])(project.id);
  const tmp13 = setDestination(first.useState("details"), 2);
  let closure_10 = tmp13[1];
  const tmp15 = project;
  const first2 = tmp13[0];
  let obj2 = project(shareTicket[10]);
  const sharedValue = obj2.useSharedValue(0);
  let obj3 = project(shareTicket[10]);
  let items = [memo, sharedValue, 32];
  let c0;
  let c1;
  [tmp17, tmp18, tmp19] = items;
  class ConjureRemixSheetTsx1 {
    constructor() {
      let items;
      const obj = { opacity: 1 - Math.abs(_undefined.get()) / c1, transform: items };
      items = [{ translateX: _undefined.get() }];
      ({ translateX: _undefined.get() });
      return obj;
    }
  }
  const items1 = [tmp18, tmp19];
  ConjureRemixSheetTsx1.__closure = items1;
  ConjureRemixSheetTsx1.__workletHash = 11450531526791;
  ConjureRemixSheetTsx1.__initData = tmp17;
  const animatedStyle = obj3.useAnimatedStyle(ConjureRemixSheetTsx1);
  ({ ref, onLayout, height } = tmp(tmp2[11])());
  let num = 0;
  const tmp21 = tmp(tmp2[11])();
  const tmp22 = sharedValue;
  if (undefined !== height) {
    num = height;
  }
  const tmp22Result = tmp22(num);
  const items2 = [project, shareTicket];
  memo = obj.useMemo(() => {
    const obj = ConjureRemix;
    return obj.createConjureRemix(project, undefined, shareTicket);
  }, items2);
  const items3 = [memo];
  const effect = obj.useEffect(() => () => memo.dismiss(), items3);
  onPress = obj.useCallback(() => {
    const obj = onRemixed(shareTicket[13]);
    obj.hideActionSheet(c9);
  }, []);
  const items4 = [onPress, onRemixed];
  const callback1 = obj.useCallback((destination) => {
    callback();
    if (null == destination.destination) {
      onRemixed(destination.projectId, destination.guildId);
    } else {
      const obj = openConjureDestination;
      const result = obj.openConjureDestination(destination.destination, { transitionToGuildFirst: true });
    }
  }, items4);
  let tmp28 = tmp(tmp2[15])({ remix: memo, onComplete: callback1 });
  closure_14 = tmp28;
  phase = tmp28.phase;
  const intl = tmp15(tmp2[16]).intl;
  const stringResult = intl.string(tmp(tmp2[17])["maL0+X"]);
  c16 = stringResult;
  const intl2 = tmp15(tmp2[16]).intl;
  stringResult1 = intl2.string(tmp(tmp2[17])["0Vceid"]);
  const intl3 = tmp15(tmp2[16]).intl;
  const stringResult2 = intl3.string(tmp(tmp2[17])["pgbZu+"]);
  id = undefined;
  if (destinationGuild != null) {
    id = destinationGuild.id;
  }
  if (id == null) {
    id = null;
  }
  const tmp15Result = tmp15(tmp2[18]);
  let result = tmp15Result.conjureCopyKeepsUpdates(project, id, "copy" === first);
  const kind = phase.kind;
  const tmp34 = 0 === tmp(tmp2[19])() && "running" !== kind && !first1;
  const tmp15Result2 = tmp15(tmp2[12]);
  const tmp35 = tmp15Result2.isValidCopyName(str2) && !tmp34;
  closure_19 = tmp35;
  if (tmp11 == null) {
    let stringResult3 = null;
    if (tmp34) {
      const intl4 = tmp15(tmp2[16]).intl;
      stringResult3 = intl4.string(tmp(tmp2[17])["lh+h/p"]);
    }
  }
  const intl5 = tmp15(tmp2[16]).intl;
  const string = intl5.string;
  if (result) {
    let HC4Z7C;
    if (null != id) {
      HC4Z7C = tmp(tmp2[17]).eayJhs;
    } else {
      HC4Z7C = tmp(tmp2[17]).HC4Z7C;
    }
    prop = HC4Z7C;
  } else {
    prop = tmp(tmp2[17])["xMU5+Y"];
  }
  let tmp39 = null != destinationGuild;
  const stringResult4 = string(prop);
  if (tmp39) {
    tmp39 = permissions.length > 0;
  }
  const items5 = [sharedValue];
  closure_20 = obj.useCallback((arg0) => {
    closure_10(arg0);
    let num = -32;
    if ("permissions" === arg0) {
      num = 32;
    }
    set = sharedValue.set;
    const withSequence = _mod1661.withSequence;
    _mod1661;
    const obj = timing_timing;
    const withTimingResult = obj.withTiming(num, { duration: 0 });
    const obj2 = timing_timing;
    const result = set(withSequence(withTimingResult, obj2.withTiming(0, { duration: 200 })));
  }, items5);
  const items6 = [id, stringResult, guilds, stringResult1, setDestination];
  const callback2 = obj.useCallback(() => {
    let TableRowIcon;
    let obj2;
    let obj3;
    let obj4;
    let tmp2;
    const obj = { key: ConjureRemixServerSheet, stackingBehavior: "stack", content: metroImportDefault(tmp2, obj2) };
    const showActionSheet = ActionSheetActionCreators.showActionSheet;
    obj2 = {
      sheetKey: ConjureRemixServerSheet,
      title,
      guilds,
      selectedGuildId: id,
      onPick(id) {
        return setDestination(id.id);
      },
      otherOption: obj3
    };
    obj3 = {
      label: stringResult1,
      icon: metroImportDefault(TableRowIcon, obj4),
      selected: null == id,
      onPick() {
        return setDestination(project(shareTicket[7]).CONJURE_REMIX_LIBRARY);
      }
    };
    ActionSheetActionCreators;
    obj4 = { IconComponent: AppsIcon.AppsIcon };
    tmp2 = ConjureServerPickerSheetDefault;
    TableRowIcon = TableRowIcon4.TableRowIcon;
    showActionSheet(obj);
  }, items6);
  const items7 = [tmp35, tmp28, project, id, str2, first];
  if ("running" === phase.kind) {
    let obj4 = { startExpanded: true, children: str2(closure_6, obj5) };
    obj5 = { style: tmp22Result.progressScreen, children: str2(tmp(tmp2[25]), obj6) };
    const ActionSheet2 = tmp15(tmp2[24]).ActionSheet;
    obj6 = { project, title: null, subtitle: null, steps: null };
    ({ title: obj39.title, subtitle: obj39.subtitle, steps: obj39.steps } = phase);
    tmp61Result3 = str2(ActionSheet2, obj4);
  } else if ("failed" === phase.kind) {
    const obj7 = { startExpanded: true, footer: str2(closure_6, obj8), children: str2(closure_6, obj12) };
    obj8 = { style: tmp22Result.footer, ref, onLayout, children: closure_8(SafeAreaPaddingView, obj9) };
    const ActionSheet = tmp15(tmp2[24]).ActionSheet;
    obj9 = { bottom: true, style: tmp22Result.footerBody, children: items8 };
    SafeAreaPaddingView = tmp15(tmp2[26]).SafeAreaPaddingView;
    const obj10 = {
      variant: "primary",
      size: "md",
      text: intl16.string(tmp(tmp2[17])["3PvN9Y"]),
      onPress() {
          callback();
          onRemixed(phase.projectId, phase.guildId);
        }
    };
    const Button2 = tmp15(tmp2[27]).Button;
    intl16 = tmp15(tmp2[16]).intl;
    items8 = [str2(Button2, obj10), ];
    const obj11 = { variant: "secondary", size: "md", text: intl17.string(tmp15(tmp2[16]).t.cpT0Cq), onPress };
    const Button3 = tmp15(tmp2[27]).Button;
    intl17 = tmp15(tmp2[16]).intl;
    items8[1] = str2(Button3, obj11);
    obj12 = { style: tmp22Result.progressScreen, children: str2(tmp(tmp2[25]), obj13) };
    obj13 = { project, title: null, subtitle: null, steps: null, error: null };
    ({ title: obj36.title, subtitle: obj36.subtitle, steps: obj36.steps, error: obj36.error } = phase);
    tmp61Result3 = str2(ActionSheet, obj7);
  } else {
    const obj14 = { startExpanded: true, keyboardShouldPersistTaps: "handled", header: str2(BottomSheetTitleHeader, obj15), footer: null, children: null };
    const ActionSheet3 = tmp15(tmp2[24]).ActionSheet;
    obj15 = { title: intl18.string(tmp(tmp2[17]).XWgAfc), subtitle: intl19.formatToPlainString(tmp(tmp2[17]).PrV2rD, obj16) };
    BottomSheetTitleHeader = tmp15(tmp2[28]).BottomSheetTitleHeader;
    intl18 = tmp15(tmp2[16]).intl;
    intl19 = tmp15(tmp2[16]).intl;
    const obj17 = { style: tmp22Result.footer, ref, onLayout, children: null };
    const obj18 = { bottom: true, style: tmp22Result.footerBody, children: null };
    let tmp61Result = null;
    obj16 = { projectName: project.name };
    const SafeAreaPaddingView2 = tmp15(tmp2[26]).SafeAreaPaddingView;
    if (null != tmp11) {
      const obj19 = { accessibilityRole: "alert", children: str2(tmp15(tmp2[29]).Text, obj20) };
      obj20 = { variant: "body-xs/normal", color: "text-feedback-critical", children: tmp11 };
      tmp61Result = tmp61(tmp62, obj19);
    }
    const items9 = [tmp61Result, , ];
    if (tmp39) {
      let obj21;
      let tmp47;
      let tmp61Result4;
      if (!(tmp39 && "permissions" === first2)) {
        obj21 = {
          variant: "primary",
          size: "md",
          text: intl6.string(tmp15(tmp2[16]).t.PDTjLN),
          disabled: tmp45,
          onPress() {
                  return closure_20("permissions");
                }
        };
        intl6 = tmp15(tmp2[16]).intl;
        tmp45 = !tmp35;
        if (tmp35) {
          tmp45 = loading;
        }
      }
      items9[1] = str2(tmp44, obj21);
      const obj22 = { variant: "secondary", size: "md", text: null, onPress: null };
      const Button = tmp15(tmp2[27]).Button;
      const intl7 = tmp15(tmp2[16]).intl;
      const string2 = intl7.string;
      const t = tmp15(tmp2[16]).t;
      if (tmp39 && "permissions" === first2) {
        obj22.text = string2(t["13/7kX"]);
        obj22.onPress = function onPress() {
          return closure_20("details");
        };
        tmp47 = obj22;
      } else {
        obj22.text = string2(t["ETE/oC"]);
        obj22.onPress = onPress;
        tmp47 = obj22;
      }
      items9[2] = str2(Button, tmp47);
      obj18.children = items9;
      obj17.children = closure_8(SafeAreaPaddingView2, obj18);
      obj14.footer = str2(closure_6, obj17);
      const obj23 = { style: animatedStyle, children: null };
      if (tmp39 && "permissions" === first2) {
        let obj30;
        if (null != destinationGuild) {
          const obj24 = { style: tmp22Result.permissionsScreen, children: items10 };
          const obj25 = { variant: "body-md/normal", color: "text-subtle", children: formatToPlainString2(prop1, obj26) };
          const Text = tmp15(tmp2[29]).Text;
          const intl14 = tmp15(tmp2[16]).intl;
          formatToPlainString2 = intl14.formatToPlainString;
          obj26 = { projectName: str2.trim(), server: destinationGuild.name };
          prop1 = tmp(tmp2[17])["j6ScA+"];
          items10 = [str2(Text, obj25), ];
          const obj27 = { style: tmp22Result.permissions, children: items11 };
          const obj28 = { variant: "body-sm/medium", color: "text-subtle", accessibilityRole: "header", children: intl15.string(tmp(tmp2[17]).BQlj3j) };
          const Text2 = tmp15(tmp2[29]).Text;
          intl15 = tmp15(tmp2[16]).intl;
          items11 = [str2(Text2, obj28), ];
          const obj29 = { permissions };
          items11[1] = str2(tmp(tmp2[30]), obj29);
          items10[1] = closure_8(closure_6, obj27);
          obj30 = obj24;
        }
        obj23.children = closure_8(closure_6, obj30);
        obj14.children = str2(tmp48, obj23);
        tmp61Result3 = tmp61(ActionSheet3, obj14);
      }
      obj30 = { style: tmp22Result.list, children: items12 };
      const obj31 = { label: intl8.string(tmp(tmp2[17])["7gI+sw"]), value: str2, onChange: tmp7, maxLength: tmp15(tmp2[32]).MAX_PROJECT_NAME_LENGTH };
      const TextInput = tmp15(tmp2[31]).TextInput;
      intl8 = tmp15(tmp2[16]).intl;
      items12 = [str2(TextInput, obj31), , ];
      const obj32 = { title: stringResult, description: formatToPlainString(y16i9W, obj33), hasIcons: true, children: str2(TableRow, obj37) };
      const TableRowGroup = tmp15(tmp2[33]).TableRowGroup;
      const intl9 = tmp15(tmp2[16]).intl;
      formatToPlainString = intl9.formatToPlainString;
      if ("guild" === project.install_scope) {
        y16i9W = tmp(tmp2[17]).y16i9W;
      } else {
        y16i9W = tmp(tmp2[17])["NG/E0J"];
      }
      obj33 = { projectName: project.name };
      TableRow = tmp15(tmp2[34]).TableRow;
      if (null != destinationGuild) {
        const obj34 = { guild: destinationGuild, size: tmp15(tmp2[35]).GuildIconSizes.SMALL_32 };
        const tmpResult = tmp(tmp2[35]);
        tmp61Result4 = tmp61(tmpResult, obj34);
      } else {
        const obj35 = { IconComponent: tmp15(tmp2[23]).AppsIcon };
        let TableRowIcon = tmp15(tmp2[22]).TableRowIcon;
        tmp61Result4 = tmp61(TableRowIcon, obj35);
      }
      obj37 = { icon: tmp61Result4, label: name, labelLineClamp: 1, arrow: true, onPress: callback2 };
      name = undefined;
      if (destinationGuild != null) {
        name = destinationGuild.name;
      }
      if (name == null) {
        name = stringResult1;
      }
      items12[1] = str2(TableRowGroup, obj32);
      const obj38 = {
        title: stringResult2,
        hasIcons: true,
        value: str6,
        onChange(arg0) {
              return closure_6(arg0);
            },
        accessibilityLabel: stringResult2,
        children: items13
      };
      str6 = "remix";
      const TableRadioGroup = tmp15(tmp2[36]).TableRadioGroup;
      if (result) {
        str6 = "copy";
      }
      const obj40 = { value: "copy", icon: str2(TableRowIcon2, obj41), label: intl10.string(tmp(tmp2[17]).sx5jYE), subLabel: intl11.string(tmp(tmp2[17])["S+Fcvd"]), disabled: changesType };
      const TableRadioRow = tmp15(tmp2[37]).TableRadioRow;
      obj41 = { IconComponent: tmp15(tmp2[38]).CopyIcon };
      TableRowIcon2 = tmp15(tmp2[22]).TableRowIcon;
      intl10 = tmp15(tmp2[16]).intl;
      intl11 = tmp15(tmp2[16]).intl;
      items13 = [str2(TableRadioRow, obj40), ];
      const obj42 = { value: "remix", icon: str2(TableRowIcon3, obj43), label: intl12.string(tmp(tmp2[17]).ZdvGpk), subLabel: tmp53(tmp(tmp2[17]).EIh4da) };
      const TableRadioRow2 = tmp15(tmp2[37]).TableRadioRow;
      obj43 = { IconComponent: tmp15(tmp2[39]).MagicWandIcon };
      TableRowIcon3 = tmp15(tmp2[22]).TableRowIcon;
      intl12 = tmp15(tmp2[16]).intl;
      const intl13 = tmp15(tmp2[16]).intl;
      class ConjureRemixSheetTsx1 {
        constructor() {
          let items;
          const obj = { opacity: 1 - Math.abs(_undefined.get()) / c1, transform: items };
          items = [{ translateX: _undefined.get() }];
          ({ translateX: _undefined.get() });
          return obj;
        }
      }
      items13[1] = str2(TableRadioRow2, obj42);
      items12[2] = closure_8(TableRadioGroup, obj38);
    }
    const obj44 = { variant: "primary", size: "md", text: stringResult4, disabled: tmp46, onPress: tmp42 };
    tmp46 = !tmp35;
    if (tmp35) {
      tmp46 = loading;
    }
    obj21 = obj44;
  }
  return tmp61Result3;
};
export const CONJURE_REMIX_SHEET_KEY = "ConjureRemixSheet";
