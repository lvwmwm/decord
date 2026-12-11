// Module ID: 7932
// Function ID: 7933
// Name: TwoWayLinkDiscordConsent
// Dependencies: [5, 32, 19, 17, 1071, 21, 3, 5242, 7923, 1507, 7689, 1258, 7894, 38, 6702, 7624, 5776, 1113, 2]
// Exports: TwoWayLinkDiscordConsent

// Module 7932 (TwoWayLinkDiscordConsent)
import LoggerDefault from "Logger" /* 3 */;
import _modDef38 from "module_38" /* 38 */;
import Constants from "Constants" /* 1071 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

let name, platform_type, str, v0;

let c10;
let c9;
let metroImportDefault;
let metroRequire;
let react = react_mod;
({ View: metroRequire, ScrollView: metroImportDefault } = react_native);
const AnalyticEvents = Constants.AnalyticEvents;
({ jsxs: c9, jsx: c10 } = Fragment);
const tmp4 = new LoggerDefault("TwoWayLinkDiscordConsentNative");
let closure_11 = tmp4;
let closure_12 = createStyles.createStyles({ scroller: { alignSelf: "stretch", flexShrink: 1 }, flex: { flex: 1 } });
const result = size.fileFinishedImporting("modules/user_settings/connections/native/two_way_link/TwoWayLinkDiscordConsent.tsx");

export function TwoWayLinkDiscordConsent(callbackCode) {
  let Button;
  let _undefined;
  let appDetails;
  let body;
  let c5;
  let clientId;
  let header;
  let intl;
  let items2;
  let items3;
  let items4;
  let obj10;
  let obj4;
  let obj5;
  let redirectUri;
  let scopes;
  let tmp11Result;
  let tmp13;
  let tmp14;
  let tmp15;
  let tmp6;
  callbackCode = callbackCode.callbackCode;
  const callbackState = callbackCode.callbackState;
  const platformType = callbackCode.platformType;
  const onNext = callbackCode.onNext;
  const onError = callbackCode.onError;
  react = undefined;
  ({ clientId, scopes, redirectUri } = callbackCode);
  const tmp = closure_12();
  const tmp3 = platformType;
  const obj = callbackCode(platformType[8]);
  const twoWayLinkStyles = obj.useTwoWayLinkStyles();
  [tmp6, c5] = onError(react.useState(false), 2);
  const tmp5 = onError(react.useState(false), 2);
  let obj2 = callbackCode(platformType[9]);
  const route = obj2.useRoute();
  const useCallback = react.useCallback;
  let closure_0 = onNext((arg0) => {
    let closure_3;
    let _location = arg0;
    let c5 = 0;
    let c6 = 0;
    let c4 = 0;
    return (function*(arg0, value) {
      let str1;
      if (name === 2) {
        name = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          let code;
          let status;
          name = 2;
          if (0 === c5) {
            if (arg0 === 1) {
              name = 3;
              throw value;
            } else if (arg0 === 2) {
              name = 3;
              return { value, done: true };
            } else {
              platform_type = tmp;
              _location = undefined;
              code = undefined;
              status = undefined;
              v0 = 1;
              _location = _location.location;
              const obj2 = callbackState(platformType[10]);
              str = obj2.completeTwoWayLink(platform_type, _location, _location, str);
              c5 = 2;
              name = 1;
              return { value: str, done: false };
            }
          } else {
            if (1 === tmp4) {
              v0 = 0;
              const _HermesInternal = HermesInternal;
              logger.error("" + platform_type + " link error:", tmp36);
              str = tmp36.body;
              code = undefined;
              if (str != null) {
                code = str.code;
              }
              status = tmp36.status;
            } else if (arg0 === 1) {
              name = 3;
              throw value;
            } else if (arg0 === 2) {
              v0 = 0;
              name = 3;
              return { value, done: true };
            } else {
              _location = value;
              v0 = 0;
            }
            if (null != _location) {
              tmp36();
            } else {
              str = status;
              const obj6 = { current_step: name.name, platform_type, status_code: str1, error_code: code };
              str1 = undefined;
              const track = callbackState(platformType[11]).track;
              const ACCOUNT_LINK_FAILED = constants.ACCOUNT_LINK_FAILED;
              callbackState(platformType[11]);
              if (status != null) {
                str1 = str.toString();
              }
              track(ACCOUNT_LINK_FAILED, obj6);
              str = v0;
              v0(code);
            }
            name = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp36) {
          if (0 === v0) {
            name = 3;
            throw tmp36;
          } else {
            c5 = 1;
          }
        }
      }
    })();
  });
  const items = [callbackCode, callbackState, platformType, route.name, onNext, onError];
  const callback = useCallback(function() {
    return closure_0(...arguments);
  }, items);
  const tmp9 = callbackState(platformType[12])({ clientId, scopes, responseType: "code", callback, isTrustedName: true, isEmbeddedFlow: true, redirectUri, withBackPressHandler: false });
  const sendAuthorize = tmp9.sendAuthorize;
  const items1 = [sendAuthorize];
  ({ header, body, appDetails } = tmp9);
  const obj3 = { style: twoWayLinkStyles.container, children: tmp11(tmp13, obj4) };
  const callback1 = react.useCallback(() => {
    _modDef38(null != sendAuthorize, "sendAuthorize not available");
    _undefined(true);
    sendAuthorize({ isAuthorized: true });
  }, items1);
  obj4 = { style: tmp.flex, children: tmp14(tmp15, obj5) };
  obj5 = { style: tmp.scroller, children: items4 };
  let obj6 = { style: twoWayLinkStyles.body, children: items2 };
  items2 = [header, ];
  const obj7 = { style: twoWayLinkStyles.bodyContent, children: items3 };
  items3 = [body, appDetails];
  tmp13 = callbackState(platformType[14]);
  items2[1] = closure_9(route, obj7);
  items4 = [closure_9(route, obj6), ];
  const obj8 = { bottom: true, style: twoWayLinkStyles.footerContainer, children: tmp11Result };
  tmp11Result = null != sendAuthorize;
  const SafeAreaPaddingView = callbackCode(platformType[15]).SafeAreaPaddingView;
  tmp14 = closure_9;
  tmp15 = sendAuthorize;
  if (tmp11Result) {
    const obj9 = { style: twoWayLinkStyles.footerButton, children: closure_10(Button, obj10) };
    obj10 = { size: "lg", variant: "primary", text: intl.string(callbackCode(tmp3[17]).t.ZN4hkc), onPress: callback1, loading: tmp6 };
    Button = tmp2(tmp3[16]).Button;
    intl = tmp2(tmp3[17]).intl;
    tmp11Result = tmp11(tmp12, obj9);
  }
  items4[1] = closure_10(SafeAreaPaddingView, obj8);
  return closure_10(route, obj3);
}
