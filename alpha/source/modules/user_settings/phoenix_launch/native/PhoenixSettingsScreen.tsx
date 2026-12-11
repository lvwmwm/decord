// Module ID: 17918
// Function ID: 17919
// Name: PhoenixSettingsScreen
// Dependencies: [5, 32, 19, 17, 1389, 1071, 1391, 21, 5242, 575, 10245, 7693, 10122, 1113, 4861, 1381, 5776, 14641, 8612, 1634, 17912, 504, 2114, 17914, 17919, 5761, 5762, 2]
// Exports: default

// Module 17918 (PhoenixSettingsScreen)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import PremiumConstants from "PremiumConstants" /* 1391 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7693 */;
import PremiumFeaturesCards from "PremiumFeaturesCards" /* 10122 */;
import openPremiumModalDefault from "openPremiumModal" /* 10245 */;
import switchToPhoenix from "switchToPhoenix" /* 17919 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import UserStore from "UserStore" /* 1389 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
const switchToPhoenixDefault = switchToPhoenix;
let _require, c2, c5, closure_0, closure_3;

let c10;
let obj2;
let unpackModuleId;
function openNitroUpgrade() {
  let items;
  let obj2;
  const obj = { analyticsLocation: obj2, analyticsLocations: items, premiumFeatureCardOrder: PremiumFeaturesCards.PremiumFeatureCardOrder.TIER_2_LEADING };
  items = [];
  obj2 = { section: AnalyticsSections.SETTINGS_PHOENIX };
  const tmp = openPremiumModalDefault;
  items[0] = AnalyticsLocationDefault.USER_SETTINGS;
  tmp(obj);
}
const ScrollView = react_native.ScrollView;
const AnalyticsSections = Constants.AnalyticsSections;
const PremiumTypes = PremiumConstants.PremiumTypes;
({ jsx: c10, jsxs: unpackModuleId } = Fragment);
let obj = { container: { flex: 1 }, content: obj2, heading: { maxWidth: 281 } };
obj2 = { paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_24 };
let closure_12 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/user_settings/phoenix_launch/native/PhoenixSettingsScreen.tsx");

export default function PhoenixSettingsScreen() {
  let FireIcon;
  let Stack;
  let TIER_2;
  let action;
  let body;
  let bottom;
  let callback;
  let currentUser;
  let intl3;
  let intl5;
  let intl6;
  let intl7;
  let items4;
  let items5;
  let items6;
  let note;
  let obj12;
  let obj9;
  let title;
  let tmp10;
  let tmp16;
  let tmp18;
  const tmp = closure_12();
  _require = tmp;
  const tmp3 = dependencyMap;
  bottom = bottom(1634)().bottom;
  let obj = react;
  let items = [tmp.content, bottom];
  const memo = react.useMemo(() => {
    const items = [closure_0.content, { paddingBottom: bottom + nativeDefault.space.PX_16 }];
    ({ paddingBottom: bottom + nativeDefault.space.PX_16 });
    return items;
  }, items);
  let obj2 = bottom(17912);
  const requiresNitro = obj2.useConfig({ location: "PhoenixSettingsScreen" }, { autoTrackExposure: false }).requiresNitro;
  let obj3 = require("get initialized");
  const items1 = [UserStore];
  const stateFromStores = obj3.useStateFromStores(items1, () => {
    const obj = closure_0(dependencyMap[22]);
    return obj.isPremium(currentUser.getCurrentUser(), TIER_2.TIER_2);
  });
  let obj4 = require("PhoenixLaunchState");
  const shouldLaunchPhoenix = obj4.useShouldLaunchPhoenix();
  const obj5 = require("PhoenixLaunchState");
  const isPhoenixRolloutForced = obj5.useIsPhoenixRolloutForced();
  [tmp10, dependencyMap] = _slicedToArray(react.useState(false), 2);
  const tmp9 = _slicedToArray(react.useState(false), 2);
  const useCallback = react.useCallback;
  _require = callback(function*(arg0, value) {
    let v1;
    closure_0 = arg0;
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
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      let c4;
      try {
        c5 = 2;
        if (0 === c2) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_1 = tmp;
            c2(true);
            c4 = 1;
            c2 = 2;
            c5 = 1;
            const obj4 = { value: closure_0(), done: false };
            return obj4;
          }
        } else if (1 === tmp4) {
          c4 = 0;
          c2(false);
          throw closure_3;
        } else if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 0;
          c2(false);
          c5 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          c4 = 0;
          c2(false);
          c5 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp19) {
        closure_3 = tmp19;
        if (0 === c4) {
          c5 = 3;
          throw tmp19;
        } else {
          c2 = 1;
        }
      }
    }
  });
  callback = useCallback(function() {
    return closure_0(...arguments);
  }, []);
  let tmp12 = !requiresNitro;
  if (requiresNitro) {
    tmp12 = stateFromStores;
  }
  const items2 = [callback];
  const items3 = [callback];
  const callback1 = obj.useCallback(() => callback(switchToPhoenixDefault), items2);
  const obj6 = { title: null, body: null, note: null, action: null };
  const callback2 = obj.useCallback(() => callback(switchToPhoenix.cancelSwitchToPhoenix), items3);
  const intl = tmp5(1113).intl;
  const string = intl.string;
  const tmp2Result = bottom(4861);
  if (tmp12) {
    let obj8;
    obj6.title = string(tmp2Result["zq7l/x"]);
    const intl4 = tmp5(1113).intl;
    const string2 = intl4.string;
    const tmp5Result = require("PlatformUtils");
    const isAndroidResult = tmp5Result.isAndroid();
    const tmp2Result2 = bottom(4861);
    obj6.note = string2(isAndroidResult ? tmp2Result2.EbZ9Ec : tmp2Result2.sDKQNC);
    const Button2 = tmp5(5776).Button;
    if (shouldLaunchPhoenix) {
      const obj7 = { variant: "secondary", text: intl6.string(bottom(4861).TUZMAM), loading: tmp10, onPress: callback2 };
      intl6 = tmp5(1113).intl;
      obj8 = obj7;
    } else {
      obj8 = { variant: "primary", icon: tmp21(FireIcon, obj9), text: intl5.string(tmp2(4861).vVxb4Y), loading: tmp10, onPress: callback1 };
      obj9 = { size: "sm", color: bottom(575).colors.CONTROL_PRIMARY_TEXT_DEFAULT };
      FireIcon = tmp5(14641).FireIcon;
      intl5 = tmp5(1113).intl;
    }
    obj6.action = closure_10(Button2, obj8);
    tmp16 = tmp21;
    tmp18 = obj6;
  } else {
    obj6.title = string(tmp2Result.y9iUhJ);
    const intl2 = tmp5(1113).intl;
    obj6.body = intl2.string(bottom(4861)["4AA4MK"]);
    tmp16 = closure_10;
    const obj10 = { variant: "expressive", icon: bottom(8612), text: intl3.string(bottom(4861).SdwcaZ), onPress: openNitroUpgrade };
    const Button = tmp5(5776).Button;
    intl3 = tmp5(1113).intl;
    obj6.action = closure_10(Button, obj10);
    tmp18 = obj6;
  }
  ({ body, note } = tmp18);
  const obj11 = { style: tmp.container, contentContainerStyle: memo, children: tmp23(Stack, obj12) };
  ({ title, action } = tmp18);
  obj12 = { spacing: bottom(575).space.PX_16, children: items5 };
  Stack = tmp5(5761).Stack;
  const obj13 = { spacing: bottom(575).space.PX_8, children: items4 };
  const Stack2 = tmp5(5761).Stack;
  items4 = [, , ];
  const obj14 = { variant: "display-sm", style: tmp.heading, children: title };
  items4[0] = tmp16(require("Text/Text").Heading, obj14);
  const obj15 = { variant: "body-sm/medium", color: "text-subtle", children: intl7.string(bottom(4861).Ej7Ybg) };
  const Text = tmp5(5762).Text;
  intl7 = tmp5(1113).intl;
  items4[1] = tmp16(Text, obj15);
  let tmp16Result = null;
  const tmp22 = ScrollView;
  if (null != body) {
    const obj16 = { variant: "body-sm/medium", color: "text-subtle", children: body };
    tmp16Result = tmp16(tmp5(5762).Text, obj16);
  }
  items4[2] = tmp16Result;
  items5 = [tmp23(Stack2, obj13), ];
  const obj17 = { spacing: bottom(575).space.PX_12, children: items6 };
  const Stack3 = tmp5(5761).Stack;
  let tmp25 = null;
  if (!isPhoenixRolloutForced) {
    tmp25 = action;
  }
  items6 = [tmp25, ];
  let tmp16Result2 = null;
  if (null != note) {
    const obj18 = { variant: "body-xs/normal", color: "text-subtle", children: note };
    tmp16Result2 = tmp16(tmp5(5762).Text, obj18);
  }
  items6[1] = tmp16Result2;
  items5[1] = closure_11(Stack3, obj17);
  return tmp16(tmp22, obj11);
};
