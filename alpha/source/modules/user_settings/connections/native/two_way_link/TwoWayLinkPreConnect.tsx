// Module ID: 7927
// Function ID: 7928
// Name: TwoWayLinkPreConnect
// Dependencies: [32, 5, 19, 17, 1071, 21, 3, 5242, 7689, 7928, 7923, 1507, 1258, 5950, 1381, 7690, 38, 5772, 572, 5958, 5762, 1113, 7624, 5776, 2]
// Exports: TwoWayLinkPreConnect

// Module 7927 (TwoWayLinkPreConnect)
import LoggerDefault from "Logger" /* 3 */;
import react_native from "react-native" /* 17 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import ConnectedAccountsActionCreatorsDefault from "ConnectedAccountsActionCreators" /* 7689 */;
import TwoWayLinkType from "TwoWayLinkType" /* 7928 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import _asyncToGenerator_mod from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

let _undefined, c5, callbackState;

let c10;
let c9;
let metroImportAll;
let metroImportDefault;
let obj = function _fetchAuthorizeURL() {
  obj = _asyncToGenerator(async (arg0) => {
    let c1;
    let c2;
    let closure_0 = arg0;
    const obj4 = { twoWayLinkType: TwoWayLinkType.TwoWayLinkType.MOBILE };
    const authorize = ConnectedAccountsActionCreatorsDefault.authorize;
    await authorize(closure_0, obj4);
    return arg1.body.url;
  });
  return obj(...arguments);
};
let _asyncToGenerator = _asyncToGenerator_mod;
const View = react_native.View;
({ AnalyticEvents: metroImportDefault, WebBrowserType: metroImportAll } = Constants);
({ jsx: c9, jsxs: c10 } = Fragment);
const tmp4 = new LoggerDefault("TwoWayLink");
let closure_11 = tmp4;
let closure_12 = createStyles.createStyles({ image: { marginBottom: 32 }, redirect: { marginTop: 8 } });
const result = size.fileFinishedImporting("modules/user_settings/connections/native/two_way_link/TwoWayLinkPreConnect.tsx");

export function TwoWayLinkPreConnect(platformType) {
  let Button;
  let autoStart;
  let body;
  let c4;
  let img;
  let imgStyle;
  let intl;
  let intl2;
  let items3;
  let items4;
  let items5;
  let obj11;
  let obj12;
  let obj9;
  let redirectDestination;
  let title;
  let tmp6;
  platformType = platformType.platformType;
  const onError = platformType.onError;
  const onNext = platformType.onNext;
  ({ imgStyle, redirectDestination, autoStart } = platformType);
  ({ img, title, body } = platformType);
  if (autoStart === undefined) {
    autoStart = false;
  }
  _asyncToGenerator = undefined;
  let route;
  let tmp = closure_12();
  const tmp3 = onNext;
  obj = platformType(onNext[10]);
  const twoWayLinkStyles = obj.useTwoWayLinkStyles();
  [tmp6, c4] = autoStart(route.useState(false), 2);
  const tmp5 = autoStart(route.useState(false), 2);
  let obj2 = platformType(onNext[11]);
  route = obj2.useRoute();
  const ref = route.useRef(undefined);
  let closure_7 = route.useRef(false);
  const effect = route.useEffect(() => {
    closure_7.current = true;
    return () => {
      closure_1_7.current = false;
    };
  }, []);
  const items = [onError, platformType, route.name];
  const onPress = route.useCallback(_asyncToGenerator(async (arg0, value) => {
    let closure_0;
    let closure_1;
    let closure_2;
    let code;
    let str1;
    let v1;
    function fetchAuthorizeURL() {
      return closure_1_13(...arguments);
    }
    if (c5 === 2) {
      c5 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      let c3;
      try {
        let state;
        c5 = 2;
        if (0 === _undefined) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            platformType = undefined;
            state = undefined;
            _undefined(true);
            c3 = 1;
            _undefined = 2;
            c5 = 1;
            const obj5 = { value: fetchAuthorizeURL(platformType), done: false };
            return obj5;
          }
        } else if (1 === _undefined) {
          c3 = 0;
          const obj6 = { current_step: closure_129_5.name, platform_type: closure_129_0, status_code: str1, error_code: code };
          str1 = undefined;
          const track = tmp(tmp55[12]).track;
          const ACCOUNT_LINK_FAILED = constants.ACCOUNT_LINK_FAILED;
          const tmp35 = tmp(tmp55[12]);
          if (tmp55.status != null) {
            str1 = str.toString();
          }
          const body = tmp55.body;
          code = undefined;
          if (body != null) {
            code = body.code;
          }
          track(ACCOUNT_LINK_FAILED, obj6);
          if (closure_129_7.current) {
            closure_129_4(false);
            closure_129_1();
            c5 = 3;
            const obj7 = { value: undefined, done: true };
            return obj7;
          } else {
            c5 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } else if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 0;
          c5 = 3;
          const obj8 = { value, done: true };
          return obj8;
        } else {
          platformType = value;
          c3 = 0;
          if (closure_129_7.current) {
            let IN_APP;
            const openURL = tmp(tmp55[13]).openURL;
            const tmp9 = tmp(tmp55[13]);
            obj = platformType(tmp55[14]);
            const tmp10 = platformType;
            if (obj.isAndroid()) {
              IN_APP = tmp14.EXTERNAL;
            } else {
              IN_APP = tmp14.IN_APP;
            }
            openURL(tmp10, IN_APP);
            closure_129_4(false);
            const obj2 = platformType(tmp55[15]);
            state = obj2.getCallbackParamsFromURL(platformType).state;
            tmp(tmp55[16])(null != state, "Authorize URL state query parameter must be present");
            closure_129_6.current = state;
          }
          c5 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp55) {
        if (0 === c3) {
          c5 = 3;
          throw tmp55;
        } else {
          _undefined = 1;
        }
      }
    }
  }), items);
  let tmp10 = onError(onNext[17])(() => {
    const tmp = autoStart;
    if (tmp) {
      callback();
    }
  });
  const items1 = [platformType, onNext];
  const callback1 = route.useCallback((callbackState) => {
    callbackState = callbackState.callbackState;
    if (callbackState === ref.current) {
      obj = { callbackCode: tmp, callbackState };
      onNext(obj);
    } else {
      const _HermesInternal = HermesInternal;
      logger.warn("" + platformType + " link: received mismatching callback state!");
    }
  }, items1);
  const items2 = [callback1];
  const effect1 = route.useEffect(() => {
    obj = DispatcherDefault;
    const subscription = obj.subscribe("USER_CONNECTIONS_LINK_CALLBACK", callback1);
    return () => {
      obj = onError(onNext[18]);
      obj.unsubscribe("USER_CONNECTIONS_LINK_CALLBACK", callback1);
    };
  }, items2);
  const tmp14 = ref;
  let obj3 = { style: twoWayLinkStyles.container, children: items5 };
  let obj4 = { style: twoWayLinkStyles.content, children: items4 };
  let obj5 = { source: img, style: items3 };
  items3 = [tmp.image, ];
  const tmp16 = onError(onNext[19]);
  if (imgStyle == null) {
    imgStyle = false;
  }
  items3[1] = imgStyle;
  items4 = [tmp15(tmp16, obj5), , , ];
  let obj6 = { variant: "heading-xl/semibold", color: "mobile-text-heading-primary", style: twoWayLinkStyles.title, accessibilityRole: "header", children: title };
  items4[1] = callback1(platformType(tmp3[20]).Text, obj6);
  let obj7 = { variant: "body-md/medium", color: "text-default", style: twoWayLinkStyles.body, children: body };
  items4[2] = callback1(platformType(tmp3[20]).Text, obj7);
  let tmp15Result = null != redirectDestination;
  if (tmp15Result) {
    let obj8 = { style: tmp.redirect, variant: "body-sm/medium", color: "text-default", children: intl.format(tmp2(tmp3[21]).t.XhlYYn, obj9) };
    const Text = tmp2(tmp3[20]).Text;
    intl = tmp2(tmp3[21]).intl;
    obj9 = { redirectUrl: redirectDestination };
    tmp15Result = tmp15(Text, obj8);
  }
  items4[3] = tmp15Result;
  items5 = [tmp13(tmp14, obj4), ];
  const obj10 = { bottom: true, style: twoWayLinkStyles.footerContainer, children: callback1(tmp14, obj11) };
  obj11 = { style: twoWayLinkStyles.footerButton, children: callback1(Button, obj12) };
  const SafeAreaPaddingView = tmp2(tmp3[22]).SafeAreaPaddingView;
  obj12 = { variant: "primary", size: "lg", text: intl2.string(platformType(tmp3[21]).t["3PatSz"]), onPress, loading: tmp6 };
  Button = tmp2(tmp3[23]).Button;
  intl2 = tmp2(tmp3[21]).intl;
  items5[1] = callback1(SafeAreaPaddingView, obj10);
  return closure_10(tmp14, obj3);
}
