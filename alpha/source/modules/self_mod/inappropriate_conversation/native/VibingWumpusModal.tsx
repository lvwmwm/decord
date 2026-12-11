// Module ID: 11767
// Function ID: 11768
// Name: VibingWumpusModal
// Dependencies: [32, 19, 17, 5243, 11714, 11768, 1071, 21, 11769, 11770, 5242, 575, 563, 10882, 1258, 5958, 6956, 6642, 11771, 5762, 1113, 5776, 5809, 7961, 8925, 7368, 2]
// Exports: default

// Module 11767 (VibingWumpusModal)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1258 */;
import Navigator from "Navigator" /* 7368 */;
import InappropriateConversationsActionCreators from "InappropriateConversationsActionCreators" /* 10882 */;
import Constants2 from "Constants" /* 11714 */;
import _modDef11769 from "module_11769" /* 11769 */;
import _modDef11770 from "module_11770" /* 11770 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5243 */;
import InappropriateConversationsConstants from "InappropriateConversationsConstants" /* 11768 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let importDefault;

let c9;
let closure_12;
let map1;
let metroImportAll;
let obj6;
let obj7;
let obj8;
let unpackModuleId;
class VibingWumpusScreen {
  constructor() {
    let PauseIcon;
    let closure_1;
    let constants2;
    let constants3;
    let intl;
    let intl2;
    let intl3;
    let items2;
    let items3;
    let items4;
    let num;
    let obj13;
    let obj3;
    let stateFromStores;
    let stringResult;
    let useReducedMotion;
    const tmp = closure_15();
    const tmp2 = stateFromStores(react.useState(false), 2);
    const first = tmp2[0];
    importDefault = tmp2[1];
    const ref = react.useRef(null);
    obj = first(ref[12]);
    const items = [AccessibilityStore];
    stateFromStores = obj.useStateFromStores(items, () => useReducedMotion.useReducedMotion);
    const effect = react.useEffect(() => {
      let date = new Date();
      obj = date(ref[13]);
      let result = obj.playVibingWumpusMusic();
      let obj3 = { source: constants2.INAPPROPRIATE_CONVERSATION };
      const obj2 = closure_1(ref[14]);
      obj2.track(constants3.VIBING_WUMPUS_VIEWED, obj3);
      return () => {
        let time;
        obj = { duration_open_ms: time - date.getTime(), source: constants2.INAPPROPRIATE_CONVERSATION };
        const track = closure_1(ref[14]).track;
        const VIBING_WUMPUS_CLOSED = constants3.VIBING_WUMPUS_CLOSED;
        closure_1(ref[14]);
        date = new Date();
        time = date.getTime();
        track(VIBING_WUMPUS_CLOSED, obj);
        const obj3 = first(ref[13]);
        const result = obj3.stopVibingWumpusMusic();
      };
    }, []);
    let obj2 = { source: obj3.getAssetSource(obj), style: tmp.rings };
    const tmp13 = require("FastImage");
    obj3 = first(ref[16]);
    const items1 = [closure_11(tmp13, obj2), ];
    let tmp14 = View;
    let obj4 = { style: tmp.container, children: items2 };
    let obj5 = { source: first(ref[18]), ref, autoPlay: !stateFromStores, loop: true, style: tmp.wumpus, progress: num };
    num = undefined;
    const tmp10 = closure_13;
    const tmp12 = importDefault;
    const tmp15 = require("LottieAnimationView");
    if (stateFromStores) {
      num = 0.8;
    }
    items2 = [tmp11(tmp15, obj5), , ];
    const obj6 = { style: tmp.warningText, children: items3 };
    const obj7 = { variant: "heading-xl/semibold", style: tmp.takeoverHeader, accessibilityRole: "header", children: intl.string(first(ref[20]).t.L4ifkZ) };
    const Text = tmp5(tmp6[19]).Text;
    intl = tmp5(tmp6[20]).intl;
    items3 = [tmp11(Text, obj7), ];
    const obj8 = { variant: "body-md/medium", style: tmp.takeoverDescription, children: intl2.string(first(ref[20]).t.R8LCMZ) };
    const Text2 = tmp5(tmp6[19]).Text;
    intl2 = tmp5(tmp6[20]).intl;
    items3[1] = closure_11(Text2, obj8);
    items2[1] = closure_12(tmp14, obj6);
    const obj9 = { style: tmp.ctaContainer, children: items4 };
    const obj10 = {
      variant: "primary",
      size: "lg",
      text: intl3.string(first(ref[20]).t["8eKkaf"]),
      grow: true,
      onPress: function handleBackToConversation() {
        obj = closure_1(ref[14]);
        const obj2 = { action: constants.BACK_TO_CONVERSATION };
        obj.track(constants3.VIBING_WUMPUS_ACTION, obj2);
        const obj3 = closure_1(ref[22]);
        obj3.popWithKey(VIBING_WUMPUS_MODAL_KEY);
      }
    };
    const Button = tmp5(tmp6[21]).Button;
    intl3 = tmp5(tmp6[20]).intl;
    items4 = [tmp11(Button, obj10), ];
    const Button2 = tmp5(tmp6[21]).Button;
    const intl4 = tmp5(tmp6[20]).intl;
    const string = intl4.string;
    const t = tmp5(tmp6[20]).t;
    if (first) {
      stringResult = string(t.RscU7I);
    } else {
      stringResult = string(t.ZcgDJX);
    }
    const obj11 = {
      variant: "tertiary",
      size: "lg",
      text: stringResult,
      grow: true,
      onPress: function handlePauseTogglePress() {
        obj = InappropriateConversationsActionCreators;
        if (first) {
          const result = obj.playVibingWumpusMusic();
          const obj3 = { action: metroImportAll.PLAY };
          const obj4 = AnalyticsUtilsDefault;
          obj4.track(AnalyticEvents.VIBING_WUMPUS_ACTION, obj3);
        } else {
          const result1 = obj.pauseVibingWumpusMusic();
          const obj5 = { action: metroImportAll.PAUSE };
          const obj2 = AnalyticsUtilsDefault;
          obj2.track(AnalyticEvents.VIBING_WUMPUS_ACTION, obj5);
        }
        let tmp14 = stateFromStores;
        if (!tmp14) {
          if (first) {
            const current = ref.current;
            if (current != null) {
              current.resume();
            }
          }
          closure_1(!first);
        }
        if (!tmp14) {
          tmp14 = tmp;
        }
        if (!tmp14) {
          const current2 = ref.current;
          if (current2 != null) {
            current2.pause();
          }
        }
      },
      icon: closure_11(PauseIcon, obj13)
    };
    if (first) {
      PauseIcon = tmp5(tmp6[23]).PlayIcon;
    } else {
      PauseIcon = tmp5(tmp6[24]).PauseIcon;
    }
    const obj12 = { children: items1 };
    obj13 = { size: "md", color: tmp12(ref[11]).colors.REDESIGN_BUTTON_TERTIARY_TEXT };
    items4[1] = closure_11(Button2, obj11);
    items2[2] = closure_12(tmp14, obj9);
    items1[1] = closure_12(tmp14, obj4);
    return closure_12(tmp10, obj12);
  }
}
const View = react_native.View;
const VIBING_WUMPUS_MODAL_KEY = Constants2.VIBING_WUMPUS_MODAL_KEY;
({ VibingWumpusAction: metroImportAll, VibingWumpusSource: c9 } = InappropriateConversationsConstants);
const AnalyticEvents = Constants.AnalyticEvents;
({ jsx: unpackModuleId, jsxs: closure_12, Fragment: map1 } = Fragment);
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef11769 };
obj[1] = obj2;
let obj3 = { uri: _modDef11769 };
obj[2] = obj3;
let obj4 = { uri: _modDef11770 };
obj[3] = obj4;
let createStyles = createStyles_mod;
let obj5 = { container: obj6, warningText: obj7, ctaContainer: obj8, takeoverHeader: { textAlign: "center" }, takeoverDescription: { textAlign: "center" }, wumpus: { height: 187 }, rings: { position: "absolute", width: "100%", height: 440, top: 120 } };
obj6 = { display: "flex", alignItems: "center", justifyContent: "center", padding: nativeDefault.space.PX_32, gap: nativeDefault.space.PX_16, height: "100%" };
createStyles = createStyles.createStyles;
obj7 = { marginBottom: nativeDefault.space.PX_16, gap: nativeDefault.space.PX_4 };
obj8 = { display: "flex", alignItems: "center", alignSelf: "stretch", gap: nativeDefault.space.PX_16 };
let closure_15 = createStyles(obj5);
let result = size.fileFinishedImporting("modules/self_mod/inappropriate_conversation/native/VibingWumpusModal.tsx");

export default function VibingWumpusModal() {
  let obj2;
  obj = { screens: obj2, initialRouteName: "VIBING_WUMPUS" };
  obj2 = {
    VIBING_WUMPUS: {
      title: "",
      fullscreen: true,
      headerShown: false,
      render() {
        return closure_1_11(VibingWumpusScreen, {});
      }
    }
  };
  return unpackModuleId(Navigator.Navigator, obj);
};
export { VibingWumpusScreen };
