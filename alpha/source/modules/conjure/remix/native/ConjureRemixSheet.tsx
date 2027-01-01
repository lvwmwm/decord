// Module ID: 11022
// Function ID: 11023
// Name: ConjureRemixSheet
// Dependencies: [5, 32, 19, 17, 5552, 21, 5398, 575, 8217, 11023, 11027, 7990, 504, 11029, 1114, 4499, 5407, 11030, 1662, 9067, 11024, 5835, 11032, 11343, 11356, 11346, 11357, 5952, 11345, 7877, 11358, 7791, 5940, 11325, 5926, 11359, 11559, 11549, 7621, 11560, 2]
// Exports: default

// Module 11022 (ConjureRemixSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import _mod1662 from "module_1662" /* 1662 */;
import AccessibilityAnnouncer2 from "AccessibilityAnnouncer" /* 5407 */;
import timing_timing from "timing/timing" /* 5952 */;
import ConjureActionCreators from "ConjureActionCreators" /* 7990 */;
import ExpressiveGradient2 from "ExpressiveGradient" /* 8217 */;
import ConjureRemix from "ConjureRemix" /* 11024 */;
import conjureCopyDefaultName from "conjureCopyDefaultName" /* 11029 */;
import openConjureDestination from "openConjureDestination" /* 11032 */;
import conjureCopyPlan from "conjureCopyPlan" /* 11346 */;
import conjureTarget from "conjureTarget" /* 11357 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

const conjureCopyDefaultNameDefault = conjureCopyDefaultName;
let _require, closure_1, closure_2, set, source, start;

let c10;
let c9;
let metroImportAll;
let tmp2;
const useConjureRemixDestination = tmp2(11023);
function SheetGradientBackground(arg0) {
  let ExpressiveGradient;
  let obj2;
  const obj = { children: metroImportAll(ExpressiveGradient, obj2) };
  const merged = Object.assign(arg0);
  obj2 = { offsetBottom: 0.25, color: "blue", backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH };
  ExpressiveGradient = ExpressiveGradient2.ExpressiveGradient;
  return metroImportAll(View, obj);
}
let View = react_native.View;
({ jsx: metroImportAll, jsxs: c9, Fragment: c10 } = Fragment);
const ConjureRemixSheet_str = "ConjureRemixSheet";
let closure_12 = createStyles.createStyles((arg0) => {
  let obj2;
  let sum;
  const obj = { screen: obj2, topSection: { gap: nativeDefault.space.PX_16 }, appIdentity: { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 }, appIdentityText: { flex: 1, gap: nativeDefault.space.PX_4 }, actionSection: { gap: nativeDefault.space.PX_8 }, destinationRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: nativeDefault.space.PX_12, paddingVertical: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_12, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_SUBTLE, borderRadius: nativeDefault.radii.md, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE }, adaptNote: { paddingHorizontal: nativeDefault.space.PX_4 }, footer: { backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH, paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_12 }, footerBody: { gap: nativeDefault.space.PX_10 }, permissions: { gap: nativeDefault.space.PX_8 }, permissionsScreen: { gap: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_8, paddingBottom: arg0 + nativeDefault.space.PX_16 }, progressScreen: { paddingBottom: arg0 + nativeDefault.space.PX_24 } };
  obj2 = { gap: nativeDefault.space.PX_24, minHeight: sum + nativeDefault.space.PX_16 + arg0, paddingTop: nativeDefault.space.PX_8, paddingBottom: arg0 + nativeDefault.space.PX_16 };
  sum = nativeDefault.space.PX_192 + nativeDefault.space.PX_160;
  ({ gap: nativeDefault.space.PX_16 });
  ({ flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 });
  ({ flex: 1, gap: nativeDefault.space.PX_4 });
  ({ gap: nativeDefault.space.PX_8 });
  ({ flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: nativeDefault.space.PX_12, paddingVertical: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_12, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_SUBTLE, borderRadius: nativeDefault.radii.md, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE });
  ({ paddingHorizontal: nativeDefault.space.PX_4 });
  ({ backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH, paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_12 });
  ({ gap: nativeDefault.space.PX_10 });
  ({ gap: nativeDefault.space.PX_8 });
  ({ gap: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_8, paddingBottom: arg0 + nativeDefault.space.PX_16 });
  ({ paddingBottom: arg0 + nativeDefault.space.PX_24 });
  return obj;
});
let closure_14 = { code: "(function ConjureRemixSheetTsx1(){let[slideOffset,SLIDE_DISTANCE]=this.__closure;return{opacity:1-Math.abs(slideOffset.get())/SLIDE_DISTANCE,transform:[{translateX:slideOffset.get()}]};})" };
let result = size.fileFinishedImporting("modules/conjure/remix/native/ConjureRemixSheet.tsx");

export default function ConjureRemixSheet(project) {
  let SafeAreaPaddingView;
  let SafeAreaPaddingView2;
  let _undefined;
  let _undefined2;
  let c15;
  let c17;
  let c18;
  let c19;
  let callback;
  let changesType;
  let currentGuildId;
  let destination;
  let destinationGuild;
  let formatToPlainString;
  let guilds;
  let height;
  let intl10;
  let intl11;
  let intl12;
  let intl13;
  let intl14;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let intl8;
  let intl9;
  let items16;
  let items17;
  let items18;
  let items19;
  let items20;
  let items21;
  let items22;
  let items23;
  let items24;
  let items25;
  let items26;
  let items27;
  let items28;
  let items29;
  let items30;
  let loading;
  let obj11;
  let obj12;
  let obj19;
  let obj20;
  let obj22;
  let obj32;
  let obj4;
  let obj42;
  let obj5;
  let obj51;
  let obj7;
  let obj8;
  let onLayout;
  let onRemixed;
  let permissions;
  let prop;
  let ref;
  let setDestination;
  let str6;
  let tmp12Result6;
  let tmp18;
  let tmp22;
  let tmp25;
  let tmp26;
  let tmp27;
  let tmp55;
  let tmp56;
  let tmp57;
  let tmp60;
  let tmp70Result2;
  project = project.project;
  let str = project.mode;
  if (str === undefined) {
    str = "copy";
  }
  ({ currentGuildId, onRemixed } = project);
  const closeParentSheet = project.closeParentSheet;
  const shareTicket = project.shareTicket;
  setDestination = undefined;
  let closure_6;
  let first;
  let closure_8;
  let closure_9;
  let stateFromStores;
  let str2;
  let c12;
  let first1;
  closure_14 = undefined;
  c15 = undefined;
  loading = undefined;
  c17 = undefined;
  c18 = undefined;
  c19 = undefined;
  let sharedValue;
  let memo;
  let closure_22;
  let onClose;
  let closure_24;
  let phase;
  let c26;
  let memo1;
  let closure_28;
  let callback4;
  let callback5;
  let closure_31;
  let tmp = onRemixed;
  let tmp2 = closeParentSheet;
  const tmp3 = onRemixed(closeParentSheet[9])(project, currentGuildId, "ConjureRemixSheet");
  ({ destination, destinationGuild, setDestination } = tmp3);
  let id;
  ({ guilds, changesType } = tmp3);
  if (destinationGuild != null) {
    id = destinationGuild.id;
  }
  if (id == null) {
    id = null;
  }
  let tmp5 = null != destination;
  closure_6 = tmp5;
  const owner = tmp(tmp2[10])(project, true).owner;
  let obj = id;
  const tmp6 = setDestination;
  const tmp7 = setDestination(id.useState(null), 2);
  first = tmp7[0];
  closure_8 = tmp7[1];
  closure_9 = tmp9;
  const effect = obj.useEffect(() => {
    if ("unattempted" === first.getOwnedProjectsFetchState()) {
      const obj = project(closeParentSheet[11]);
      obj.listMyProjects();
    }
  }, []);
  let items = [id, project.guild_id];
  const effect1 = obj.useEffect(() => {
    const tmp2 = null != id && tmp !== project.guild_id && "unattempted" === ConjureProjectStore.getGuildProjectsFetchState(tmp);
    if (tmp2) {
      const obj = ConjureActionCreators;
      obj.listGuildProjects(id);
    }
  }, items);
  const tmp12 = project;
  let obj2 = project(tmp2[12]);
  const items1 = [first];
  const items2 = [tmp5, tmp9, project, id];
  stateFromStores = obj2.useStateFromStores(items1, () => {
    let result = closure_6 && !closure_9;
    if (result) {
      let sharedProjects;
      const hasConjureCopyNameCollision = conjureCopyDefaultName.hasConjureCopyNameCollision;
      const ownedProjects = ConjureProjectStore.getOwnedProjects();
      const obj = ConjureProjectStore;
      if (null != id) {
        sharedProjects = obj.getSharedProjects(tmp7);
      } else {
        sharedProjects = [];
      }
      result = hasConjureCopyNameCollision(tmp6, tmp7, ownedProjects, sharedProjects);
    }
    return result;
  }, items2);
  const items3 = [tmp9, first, project.name, stateFromStores];
  str2 = obj.useMemo(() => {
    let name;
    const tmp = closure_9;
    if (tmp) {
      name = first.name;
    } else {
      name = conjureCopyDefaultNameDefault(project.name, stateFromStores);
    }
    return name;
  }, items3);
  let stringResult = null;
  if (changesType) {
    let A7bjPh;
    const intl = tmp12(tmp2[14]).intl;
    const string = intl.string;
    if (null != destinationGuild) {
      A7bjPh = tmp(tmp2[15]).q0sZ1o;
    } else {
      A7bjPh = tmp(tmp2[15]).A7bjPh;
    }
    stringResult = string(A7bjPh);
  }
  c12 = stringResult;
  const items4 = [stringResult];
  const effect2 = obj.useEffect(() => {
    if (null != c12) {
      const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
      AccessibilityAnnouncer.announce(tmp, "polite");
    }
  }, items4);
  const tmp6Result = tmp6(obj.useState(""), 2);
  first1 = tmp6Result[0];
  closure_14 = tmp6Result[1];
  [tmp18, c15] = tmp6(obj.useState(null), 2);
  tmp6(obj.useState(null), 2);
  ({ permissions, loading } = tmp(tmp2[17])(project.id));
  let str3 = "overview";
  const useState = obj.useState;
  tmp(tmp2[17])(project.id);
  if ("remix" === str) {
    str3 = "overview";
    if (tmp5) {
      str3 = "customize";
    }
  }
  [tmp22, c17] = tmp6(useState(str3), 2);
  let str4 = "copy";
  const useState2 = obj.useState;
  tmp6(useState(str3), 2);
  if ("remix" === str) {
    str4 = "remix";
  }
  [c18, c19] = tmp6(useState2(str4), 2);
  tmp6(useState2(str4), 2);
  const tmp12Result = tmp12(tmp2[18]);
  sharedValue = tmp12Result.useSharedValue(0);
  const items5 = [closure_14, sharedValue, 32];
  let c0;
  let c1;
  [tmp25, tmp26, tmp27] = items5;
  const tmp12Result4 = tmp12(tmp2[18]);
  class ConjureRemixSheetTsx1 {
    constructor() {
      let items;
      const obj = { opacity: 1 - Math.abs(_undefined.get()) / c1, transform: items };
      items = [{ translateX: _undefined.get() }];
      ({ translateX: _undefined.get() });
      return obj;
    }
  }
  const items6 = [tmp26, tmp27];
  ConjureRemixSheetTsx1.__closure = items6;
  ConjureRemixSheetTsx1.__workletHash = 11450531526791;
  ConjureRemixSheetTsx1.__initData = tmp25;
  const animatedStyle = tmp12Result4.useAnimatedStyle(ConjureRemixSheetTsx1);
  ({ ref, onLayout, height } = tmp(tmp2[19])());
  let num = 0;
  const tmp29 = tmp(tmp2[19])();
  const tmp30 = c12;
  if (undefined !== height) {
    num = height;
  }
  const tmp30Result = tmp30(num);
  const items7 = [project, shareTicket];
  memo = obj.useMemo(() => {
    const obj = ConjureRemix;
    return obj.createConjureRemix(project, undefined, shareTicket);
  }, items7);
  closure_22 = obj.useRef(true);
  const effect3 = obj.useEffect(() => {
    closure_22.current = true;
    return () => {
      closure_1_22.current = false;
    };
  }, []);
  const items8 = [memo];
  const effect4 = obj.useEffect(() => () => memo.dismiss(), items8);
  onClose = obj.useCallback(() => {
    const obj = onRemixed(closeParentSheet[21]);
    obj.hideActionSheet(str2);
  }, []);
  const items9 = [onClose, closeParentSheet, onRemixed];
  const callback1 = obj.useCallback((destination) => {
    callback();
    if (closeParentSheet != null) {
      closeParentSheet();
    }
    if (null == destination.destination) {
      onRemixed(destination.projectId, destination.guildId);
    } else {
      const obj = openConjureDestination;
      const result = obj.openConjureDestination(destination.destination, { transitionToGuildFirst: true });
    }
  }, items9);
  const tmp37 = tmp(tmp2[23])({ remix: memo, onComplete: callback1 });
  closure_24 = tmp37;
  phase = tmp37.phase;
  const kind = phase.kind;
  const tmp38 = 0 === tmp(tmp2[24])() && "running" !== kind && !tmp9;
  let isValidCopyNameResult = tmp5;
  if (isValidCopyNameResult) {
    const tmp12Result5 = tmp12(tmp2[20]);
    isValidCopyNameResult = tmp12Result5.isValidCopyName(str2);
  }
  if (isValidCopyNameResult) {
    isValidCopyNameResult = !tmp38;
  }
  c26 = isValidCopyNameResult;
  if (tmp18 == null) {
    let stringResult1 = null;
    if (tmp38) {
      const intl2 = tmp12(tmp2[14]).intl;
      stringResult1 = intl2.string(tmp(tmp2[15])["lh+h/p"]);
    }
  }
  const items10 = [project.name];
  memo1 = obj.useMemo(() => {
    const obj = conjureCopyPlan;
    return obj.conjureCopyChangesMaxLength(project.name);
  }, items10);
  let tmp42 = null;
  if (null != destination) {
    let CONJURE_TARGET_USER = id;
    if (id == null) {
      CONJURE_TARGET_USER = tmp12(tmp2[26]).CONJURE_TARGET_USER;
    }
    tmp42 = CONJURE_TARGET_USER;
  }
  const items11 = [setDestination];
  const items12 = [memo1];
  const callback2 = obj.useCallback((arg0) => {
    let CONJURE_REMIX_LIBRARY = arg0;
    const tmp = setDestination;
    if (arg0 === conjureTarget.CONJURE_TARGET_USER) {
      CONJURE_REMIX_LIBRARY = useConjureRemixDestination.CONJURE_REMIX_LIBRARY;
    }
    return tmp(CONJURE_REMIX_LIBRARY);
  }, items11);
  let tmp45 = null != destinationGuild;
  const callback3 = obj.useCallback((arr) => closure_14(arr.slice(0, memo1)), items12);
  if (tmp45) {
    tmp45 = permissions.length > 0;
  }
  closure_28 = tmp45;
  if ("permissions" !== tmp22) {
    str6 = tmp22;
  } else {
    str6 = "overview";
  }
  const items13 = [sharedValue];
  callback4 = obj.useCallback((arg0, arg1) => {
    _undefined(arg0);
    let num = -32;
    if ("forward" === arg1) {
      num = 32;
    }
    set = sharedValue.set;
    const withSequence = _mod1662.withSequence;
    _mod1662;
    const obj = timing_timing;
    const withTimingResult = obj.withTiming(num, { duration: 0 });
    const obj2 = timing_timing;
    const result = set(withSequence(withTimingResult, obj2.withTiming(0, { duration: 200 })));
  }, items13);
  const useCallback = obj.useCallback;
  _require = shareTicket((source) => {
    let name;
    let ref;
    let serverId;
    let c3 = 0;
    let c4 = 0;
    return (function*(arg0, value) {
      if (c4 === 2) {
        c4 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        try {
          c4 = 2;
          if (0 === c3) {
            if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 3;
              return { value, done: true };
            } else {
              closure_2 = tmp4;
              closure_1 = tmp;
              source = undefined;
              const tmp39 = closure_1_26;
              if (tmp39) {
                closure_1_15(null);
                const obj4 = { source, serverId, name, changes: str2, autoUpdates: "copy" === tmp38 };
                str2 = "";
                start = start.start;
                if ("copy" !== tmp38) {
                  str2 = closure_1_13;
                }
                c3 = 1;
                c4 = 1;
                const obj5 = { value: start(obj4), done: false };
                return obj5;
              }
            }
          } else if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            return { value, done: true };
          } else {
            source = value;
            let ok;
            if (source != null) {
              ok = source.ok;
            }
            if (false === ok) {
              if (ref.current) {
                closure_1_15(source.message);
                let tmp15 = null;
                const tmp13 = closure_1_8;
                if (source.kept) {
                  tmp15 = { serverId, name };
                  const obj7 = { serverId, name };
                }
                tmp13(tmp15);
              } else {
                const obj8 = { text: source.message, variant: "critical" };
                const obj = source(closeParentSheet[28]);
                obj.showConjureCopyToast(obj8);
                c4 = 3;
                return { value: undefined, done: true };
              }
            }
          }
          c4 = 3;
          return { value: "JSON", done: null };
        } catch (tmp28) {
          c4 = 3;
          throw tmp28;
        }
      }
    })();
  });
  const items14 = [isValidCopyNameResult, tmp37, project, id, str2, first1];
  callback5 = useCallback(function() {
    return closure_0(...arguments);
  }, items14);
  const items15 = [isValidCopyNameResult, callback4, callback5, loading, tmp45];
  closure_31 = obj.useCallback((arg0) => {
    const tmp = c26;
    if (tmp) {
      const tmp2 = loading;
      if (!tmp2) {
        const tmp4 = closure_28;
        if (tmp4) {
          _undefined2(arg0);
          callback4("permissions", "forward");
        } else {
          callback5(arg0);
        }
        return tmp7;
      }
    }
  }, items15);
  if ("running" === phase.kind) {
    const obj3 = { startExpanded: true, children: closure_8(closure_6, obj4) };
    obj4 = { style: tmp30Result.progressScreen, children: closure_8(tmp(tmp2[30]), obj5) };
    const ActionSheet3 = tmp12(tmp2[29]).ActionSheet;
    obj5 = { project, title: null, subtitle: null, steps: null };
    ({ title: obj52.title, subtitle: obj52.subtitle, steps: obj52.steps } = phase);
    return closure_8(ActionSheet3, obj3);
  } else if ("failed" === phase.kind) {
    const obj6 = { startExpanded: true, footer: closure_8(closure_6, obj7), children: closure_8(closure_6, obj11) };
    obj7 = { style: tmp30Result.footer, ref, onLayout, children: closure_9(SafeAreaPaddingView2, obj8) };
    const ActionSheet2 = tmp12(tmp2[29]).ActionSheet;
    obj8 = { bottom: true, style: tmp30Result.footerBody, children: items16 };
    SafeAreaPaddingView2 = tmp12(tmp2[31]).SafeAreaPaddingView;
    const obj9 = {
      variant: "primary",
      size: "md",
      text: intl13.string(tmp(tmp2[15])["3PvN9Y"]),
      onPress() {
          callback();
          onRemixed(phase.projectId, phase.guildId);
        }
    };
    const Button6 = tmp12(tmp2[32]).Button;
    intl13 = tmp12(tmp2[14]).intl;
    items16 = [closure_8(Button6, obj9), ];
    const obj10 = { variant: "secondary", size: "md", text: intl14.string(tmp12(tmp2[14]).t.cpT0Cq), onPress: onClose };
    const Button7 = tmp12(tmp2[32]).Button;
    intl14 = tmp12(tmp2[14]).intl;
    items16[1] = closure_8(Button7, obj10);
    obj11 = { style: tmp30Result.progressScreen, children: closure_8(tmp(tmp2[30]), obj12) };
    obj12 = { project, title: null, subtitle: null, steps: null, error: null };
    ({ title: obj49.title, subtitle: obj49.subtitle, steps: obj49.steps, error: obj49.error } = phase);
    return closure_8(ActionSheet2, obj6);
  } else {
    let obj30;
    const intl15 = tmp12(tmp2[14]).intl;
    const stringResult2 = intl15.string(tmp(tmp2[15]).YvPDPG);
    const intl16 = tmp12(tmp2[14]).intl;
    const stringResult3 = intl16.string(tmp(tmp2[15]).HIEWCZ);
    const intl17 = tmp12(tmp2[14]).intl;
    const stringResult4 = intl17.string(tmp(tmp2[15])["ttKjC/"]);
    const obj13 = { style: tmp30Result.appIdentity, children: items17 };
    const obj14 = { project, size: "card" };
    items17 = [closure_8(tmp(tmp2[33]), obj14), ];
    const obj15 = { style: tmp30Result.appIdentityText, children: items18 };
    const obj16 = { variant: "body-md/semibold", color: "text-strong", children: project.name };
    items18 = [closure_8(tmp12(tmp2[34]).Text, obj16), ];
    let tmp72Result = null;
    if (null != owner) {
      const obj17 = { creator: owner, guildId: currentGuildId, surface: tmp12Result6.getConjureContextualComposerSurfaceForProject(project, currentGuildId), onClose, showDivider: false };
      const tmpResult = tmp(tmp2[35]);
      tmp12Result6 = tmp12(tmp2[36]);
      tmp72Result = tmp72(tmpResult, obj17);
    }
    items18[1] = tmp72Result;
    items17[1] = closure_9(closure_6, obj15);
    const tmp70Result = closure_9(closure_6, obj13);
    const obj18 = { startExpanded: true, keyboardShouldPersistTaps: "handled", backgroundComponent: first1, footer: closure_8(closure_6, obj19), children: closure_8(View, obj32) };
    obj19 = { style: tmp30Result.footer, ref, onLayout, children: closure_9(SafeAreaPaddingView, obj20) };
    const ActionSheet = tmp12(tmp2[29]).ActionSheet;
    let tmp72Result3 = null;
    obj20 = { bottom: true, style: tmp30Result.footerBody, children: items19 };
    SafeAreaPaddingView = tmp12(tmp2[31]).SafeAreaPaddingView;
    if (null != tmp18) {
      const obj21 = { accessibilityRole: "alert", children: closure_8(tmp12(tmp2[34]).Text, obj22) };
      obj22 = { variant: "body-xs/normal", color: "text-feedback-critical", children: tmp18 };
      tmp72Result3 = tmp72(tmp71, obj21);
    }
    items19 = [tmp72Result3, ];
    const tmp53 = stateFromStores;
    if ("overview" === str6) {
      const obj23 = {
        variant: "primary",
        size: "md",
        text: stringResult4,
        disabled: tmp57,
        onPress() {
              return closure_31("copy");
            }
      };
      tmp57 = !isValidCopyNameResult;
      const Button4 = tmp12(tmp2[32]).Button;
      if (isValidCopyNameResult) {
        tmp57 = loading;
      }
      const obj24 = { children: items20 };
      items20 = [closure_8(Button4, obj23), ];
      const obj25 = {
        variant: "secondary",
        size: "md",
        text: intl5.string(tmp(tmp2[15]).k163Pt),
        disabled: !tmp5,
        onPress() {
              return callback4("customize", "forward");
            }
      };
      const Button5 = tmp12(tmp2[32]).Button;
      intl5 = tmp12(tmp2[14]).intl;
      items20[1] = closure_8(Button5, obj25);
      obj30 = obj24;
    } else if ("customize" === str6) {
      const obj26 = {
        variant: "primary",
        size: "md",
        text: stringResult4,
        disabled: tmp56,
        onPress() {
              return closure_31("remix");
            }
      };
      tmp56 = !isValidCopyNameResult;
      const Button2 = tmp12(tmp2[32]).Button;
      if (isValidCopyNameResult) {
        tmp56 = loading;
      }
      const obj27 = { children: items21 };
      items21 = [closure_8(Button2, obj26), ];
      const obj28 = {
        variant: "secondary",
        size: "md",
        text: intl4.string(tmp12(tmp2[14]).t["13/7kX"]),
        onPress() {
              return callback4("overview", "back");
            }
      };
      const Button3 = tmp12(tmp2[32]).Button;
      intl4 = tmp12(tmp2[14]).intl;
      items21[1] = closure_8(Button3, obj28);
      obj30 = obj27;
    } else {
      const obj29 = {
        variant: "primary",
        size: "md",
        text: stringResult4,
        disabled: tmp55,
        onPress() {
              return callback5(c18);
            }
      };
      tmp55 = !isValidCopyNameResult;
      const Button8 = tmp12(tmp2[32]).Button;
      if (isValidCopyNameResult) {
        tmp55 = loading;
      }
      obj30 = { children: items22 };
      items22 = [closure_8(Button8, obj29), ];
      const obj31 = {
        variant: "secondary",
        size: "md",
        text: intl3.string(tmp12(tmp2[14]).t["13/7kX"]),
        onPress() {
              let str = "overview";
              const tmp = callback4;
              if ("remix" === c18) {
                str = "customize";
              }
              return tmp(str, "back");
            }
      };
      const Button = tmp12(tmp2[32]).Button;
      intl3 = tmp12(tmp2[14]).intl;
      items22[1] = closure_8(Button, obj31);
    }
    items19[1] = closure_9(tmp53, obj30);
    obj32 = { style: animatedStyle, children: tmp70Result2 };
    View = tmp(tmp2[18]).View;
    if ("overview" === str6) {
      const obj33 = { style: tmp30Result.screen, children: items24 };
      const obj34 = { style: tmp30Result.topSection, children: items23 };
      const obj35 = { variant: "heading-xl/semibold", color: "text-strong", children: stringResult2 };
      items23 = [closure_8(tmp12(tmp2[34]).Heading, obj35), tmp70Result];
      items24 = [closure_9(closure_6, obj34), ];
      const obj36 = { style: tmp30Result.actionSection, children: items25 };
      const obj37 = { variant: "body-sm/medium", color: "text-strong", children: intl11.string(tmp(tmp2[15]).XGobu3) };
      const Text3 = tmp12(tmp2[34]).Text;
      intl11 = tmp12(tmp2[14]).intl;
      items25 = [closure_8(Text3, obj37), , ];
      const obj38 = { style: tmp30Result.destinationRow, children: items26 };
      const obj39 = { variant: "body-sm/medium", color: "text-subtle", children: intl12.string(tmp(tmp2[15]).SA8547) };
      const Text4 = tmp12(tmp2[34]).Text;
      intl12 = tmp12(tmp2[14]).intl;
      items26 = [closure_8(Text4, obj39), ];
      const obj40 = { target: tmp42, guilds, onChange: callback2 };
      items26[1] = closure_8(tmp(tmp2[37]), obj40);
      items25[1] = closure_9(closure_6, obj38);
      let tmp72Result4 = null;
      if (null != stringResult) {
        const obj41 = { style: tmp30Result.adaptNote, children: closure_8(tmp12(tmp2[34]).Text, obj42) };
        obj42 = { variant: "body-xs/normal", color: "text-subtle", children: stringResult };
        tmp72Result4 = tmp72(tmp71, obj41);
      }
      items25[2] = tmp72Result4;
      items24[1] = closure_9(closure_6, obj36);
      tmp70Result2 = tmp70(tmp71, obj33);
    } else if ("customize" === str6) {
      const obj43 = { style: tmp30Result.screen, children: items28 };
      const obj44 = { style: tmp30Result.topSection, children: items27 };
      const obj45 = { variant: "heading-xl/semibold", color: "text-strong", children: stringResult3 };
      items27 = [closure_8(tmp12(tmp2[34]).Heading, obj45), tmp70Result];
      items28 = [closure_9(closure_6, obj44), ];
      const obj46 = { label: intl9.string(tmp(tmp2[15])["ubBv3/"]), placeholder: intl10.string(tmp(tmp2[15]).Da7zsg), value: first1, onChange: callback3, maxLength: tmp60 };
      const TextArea = tmp12(tmp2[38]).TextArea;
      intl9 = tmp12(tmp2[14]).intl;
      intl10 = tmp12(tmp2[14]).intl;
      tmp60 = undefined;
      if (first1.length > memo1 - 500) {
        tmp60 = memo1;
      }
      items28[1] = closure_8(TextArea, obj46);
      tmp70Result2 = tmp70(tmp71, obj43);
    } else {
      tmp70Result2 = null;
      if (null != destinationGuild) {
        const obj47 = { style: tmp30Result.permissionsScreen, children: items29 };
        const obj48 = { variant: "heading-lg/semibold", color: "text-strong", children: intl6.string(tmp(tmp2[15]).XWgAfc) };
        const Heading = tmp12(tmp2[34]).Heading;
        intl6 = tmp12(tmp2[14]).intl;
        items29 = [closure_8(Heading, obj48), , ];
        const obj50 = { variant: "body-md/normal", color: "text-subtle", children: formatToPlainString(prop, obj51) };
        const Text = tmp12(tmp2[34]).Text;
        const intl7 = tmp12(tmp2[14]).intl;
        formatToPlainString = intl7.formatToPlainString;
        obj51 = { projectName: str2.trim(), server: destinationGuild.name };
        prop = tmp(tmp2[15])["j6ScA+"];
        items29[1] = closure_8(Text, obj50);
        const obj53 = { style: tmp30Result.permissions, children: items30 };
        const obj54 = { variant: "body-sm/medium", color: "text-subtle", accessibilityRole: "header", children: intl8.string(tmp(tmp2[15]).BQlj3j) };
        const Text2 = tmp12(tmp2[34]).Text;
        intl8 = tmp12(tmp2[14]).intl;
        items30 = [closure_8(Text2, obj54), ];
        const obj55 = { permissions };
        items30[1] = closure_8(tmp(tmp2[39]), obj55);
        items29[2] = closure_9(closure_6, obj53);
        tmp70Result2 = tmp70(tmp71, obj47);
      }
    }
    return closure_8(ActionSheet, obj18);
  }
};
export const CONJURE_REMIX_SHEET_KEY = "ConjureRemixSheet";
