// Module ID: 14943
// Function ID: 14944
// Name: BaseEmbeddedAppWebView
// Dependencies: [32, 5, 19, 5586, 1194, 1071, 21, 5398, 3, 14944, 14945, 8224, 14946, 14497, 1382, 14933, 14947, 14948, 1384, 14949, 563, 5405, 14950, 1259, 5833, 1114, 14956, 14958, 14924, 6067, 2]
// Exports: BaseEmbeddedAppWebView

// Module 14943 (BaseEmbeddedAppWebView)
import LoggerDefault from "Logger" /* 3 */;
import Fragment from "Fragment" /* 21 */;
import Constants from "Constants" /* 1071 */;
import intl4 from "intl" /* 1114 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import URLUtilsDefault from "URLUtils" /* 1384 */;
import AlertActionCreatorsDefault from "AlertActionCreators" /* 5833 */;
import WebView2 from "WebView" /* 8224 */;
import getPostMessageJavaScriptDefault from "getPostMessageJavaScript" /* 14924 */;
import useEmbeddedAppCSPDefault from "useEmbeddedAppCSP" /* 14944 */;
import embeddedWebViewFocus from "embeddedWebViewFocus" /* 14958 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import DeveloperActivityShelfStore from "DeveloperActivityShelfStore" /* 5586 */;
import ThemeStore from "ThemeStore" /* 1194 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let c4, c5;

function BaseEmbeddedAppWebViewContent(deepLinkQueryParams) {
  let _undefined;
  let allowPopups;
  let c10;
  let constants;
  let framePolicy;
  let iframeId;
  let ignoreSilentHardwareSwitch;
  let onActivityCrash;
  let onLoadEnd;
  let queryParams;
  let referrerPolicy;
  let tmp31;
  let tmp34;
  let tmp37;
  let tmp6;
  let tmp7;
  let url;
  let waitForPreviewContent;
  ({ framePolicy, iframeId } = deepLinkQueryParams);
  deepLinkQueryParams = deepLinkQueryParams.deepLinkQueryParams;
  const shellBridgeSecret = deepLinkQueryParams.shellBridgeSecret;
  if (deepLinkQueryParams === undefined) {
    deepLinkQueryParams = {};
  }
  const activityUrl = deepLinkQueryParams.activityUrl;
  const applicationId = deepLinkQueryParams.applicationId;
  ({ queryParams, onActivityCrash } = deepLinkQueryParams);
  const onInvalidUrl = deepLinkQueryParams.onInvalidUrl;
  const isPipOrGridMode = deepLinkQueryParams.isPipOrGridMode;
  ({ ignoreSilentHardwareSwitch, onLoadEnd, waitForPreviewContent, allowPopups, referrerPolicy } = deepLinkQueryParams);
  if (ignoreSilentHardwareSwitch === undefined) {
    ignoreSilentHardwareSwitch = true;
  }
  const safeAreasConfig = deepLinkQueryParams.safeAreasConfig;
  const channelId = deepLinkQueryParams.channelId;
  const guildId = deepLinkQueryParams.guildId;
  const activitySessionId = deepLinkQueryParams.activitySessionId;
  let c11;
  let stateFromStores;
  let closure_18;
  let ref;
  let callback3;
  let syncIframeColorScheme;
  let origin;
  let callback4;
  let obj2 = safeAreasConfig;
  let tmp2 = iframeId;
  const tmp3 = onActivityCrash;
  let tmp = c11();
  const context = safeAreasConfig.useContext(iframeId(onActivityCrash[10]).WebViewContext);
  let tmp5 = onInvalidUrl(safeAreasConfig.useState(false), 2);
  [tmp6, tmp7] = tmp5;
  const tmp9 = activityUrl(onActivityCrash[29])(tmp6);
  jsx = tmp6;
  c11 = tmp7;
  const logger = tmp9;
  const items = [iframeId];
  const memo = safeAreasConfig.useMemo(() => {
    const obj = WebView2;
    return obj.getWebViewProxy(iframeId);
  }, items);
  let rect = activityUrl(onActivityCrash[12])();
  let obj3 = iframeId(onActivityCrash[13]);
  const embeddedAppShimVersion = obj3.useEmbeddedAppShimVersion("BaseEmbeddedAppWebView");
  let obj4 = applicationId(onActivityCrash[14]);
  let obj = { frame_id: iframeId, platform: iframeId(onActivityCrash[15]).ActivityPlatform.MOBILE, mobile_app_version: constants.Version };
  constants = obj4.getConstants();
  const merged = Object.assign(queryParams);
  const merged1 = Object.assign(deepLinkQueryParams);
  obj[iframeId(onActivityCrash[16]).SHIM_VERSION_PARAM] = "" + embeddedAppShimVersion;
  let tmp15 = activityUrl(onActivityCrash[17])({ allowPopups });
  const str = new URLSearchParams(obj);
  const str1 = str.toString();
  const items1 = [activityUrl, str1];
  const memo1 = safeAreasConfig.useMemo(() => {
    const obj = URLUtilsDefault;
    return obj.toURLSafe("" + activityUrl + "?" + str1);
  }, items1);
  let result;
  if (null != framePolicy) {
    const tmp2Result = tmp2(tmp3[19]);
    result = tmp2Result.deriveIframeCSPAttributeFromPolicy(framePolicy.policy);
  }
  const items2 = [guildId];
  let str2 = "light";
  const tmp2Result4 = tmp2(tmp3[20]);
  if (tmp2Result4.useStateFromStores(items2, () => {
    const obj = iframeId(onActivityCrash[21]);
    return obj.isThemeDark(guildId.theme);
  })) {
    str2 = "dark";
  }
  const tmp19 = activityUrl(tmp3[22])({ colorScheme: str2, embeddedAppUrl: activityUrl, iframeUrl: memo1, iframeSandboxAttributes: tmp15, iframeCsp: result, referrerPolicy, shimVersion: embeddedAppShimVersion, shellBridgeSecret });
  const items3 = [applicationId];
  const items4 = [applicationId];
  const callback = obj2.useCallback((nativeEvent) => {
    logger.warn("activity WebView error for appId " + applicationId + ". " + JSON.stringify(nativeEvent.nativeEvent));
  }, items3);
  const items5 = [applicationId, channelId, guildId, activitySessionId, onActivityCrash];
  const callback1 = obj2.useCallback((nativeEvent) => {
    logger.warn("activity WebView render process gone for appId " + applicationId + ". " + JSON.stringify(nativeEvent.nativeEvent));
  }, items4);
  const callback2 = obj2.useCallback(() => {
    logger.warn("activity WebView content process terminated for appId " + applicationId);
    const obj = AnalyticsUtilsDefault;
    const obj2 = { application_id: applicationId, channel_id: channelId, guild_id: guildId, activity_session_id: activitySessionId };
    obj.track(AnalyticEvents.ACTIVITY_WEB_VIEW_CONTENT_PROCESS_TERMINATED, obj2);
    onActivityCrash();
  }, items5);
  const items6 = [channelId];
  const tmp2Result5 = tmp2(tmp3[20]);
  stateFromStores = tmp2Result5.useStateFromStores(items6, () => channelId.getUseActivityUrlOverride());
  const items7 = [memo1, activityUrl, stateFromStores, tmp7];
  const effect = obj2.useEffect(function() {
    if (null == memo1) {
      const tmp = stateFromStores;
      if (tmp) {
        _undefined(true);
      } else {
        const _TypeError = TypeError;
        const _HermesInternal = HermesInternal;
        const self = this;
        const self2 = this;
        const typeError = new TypeError("Invalid embedded app URL: " + activityUrl);
        throw typeError;
      }
    }
  }, items7);
  const items8 = [tmp9, tmp6];
  const effect1 = obj2.useEffect(() => {
    let intl;
    let intl2;
    let intl3;
    const tmp = !logger && c10;
    if (tmp) {
      const obj = { title: intl.string(intl4.t.PtobXW), body: intl2.string(intl4.t["55iAUT"]), confirmText: intl3.string(intl4.t.BddRzS) };
      const show = AlertActionCreatorsDefault.show;
      AlertActionCreatorsDefault;
      intl = intl4.intl;
      intl2 = intl4.intl;
      intl3 = intl4.intl;
      show(obj);
    }
  }, items8);
  const items9 = [tmp6, tmp9, onInvalidUrl];
  const effect2 = obj2.useEffect(() => {
    let tmp2 = null != onInvalidUrl;
    const tmp = onInvalidUrl;
    if (tmp2) {
      tmp2 = !logger;
    }
    if (tmp2) {
      tmp2 = c10;
    }
    if (tmp2) {
      tmp();
    }
  }, items9);
  let left;
  if (safeAreasConfig != null) {
    left = safeAreasConfig.left;
  }
  let num;
  if (rect != null) {
    num = rect.left;
  }
  if (num == null) {
    num = 0;
  }
  let tmp28 = num;
  if (null != left) {
    let num3 = 0;
    if (!left.disable) {
      let bound;
      if (null != left.override) {
        let _Math2 = Math;
        bound = Math.max(0, left.override);
      } else {
        bound = num;
        if (null != left.offset) {
          let _Math = Math;
          bound = Math.max(0, num + left.offset);
        }
      }
      num3 = bound;
    }
    tmp28 = num3;
  }
  let rect1 = { left: tmp28, right: tmp31, top: tmp34, bottom: tmp37 };
  let right;
  if (safeAreasConfig != null) {
    right = safeAreasConfig.right;
  }
  let num4;
  if (rect != null) {
    num4 = rect.right;
  }
  if (num4 == null) {
    num4 = 0;
  }
  tmp31 = num4;
  if (null != right) {
    let num6 = 0;
    if (!right.disable) {
      let bound1;
      if (null != right.override) {
        let _Math4 = Math;
        bound1 = Math.max(0, right.override);
      } else {
        bound1 = num4;
        if (null != right.offset) {
          let _Math3 = Math;
          bound1 = Math.max(0, num4 + right.offset);
        }
      }
      num6 = bound1;
    }
    tmp31 = num6;
  }
  let top;
  if (safeAreasConfig != null) {
    top = safeAreasConfig.top;
  }
  let num7;
  if (rect != null) {
    num7 = rect.top;
  }
  if (num7 == null) {
    num7 = 0;
  }
  tmp34 = num7;
  if (null != top) {
    let num9 = 0;
    if (!top.disable) {
      let bound2;
      if (null != top.override) {
        let _Math6 = Math;
        bound2 = Math.max(0, top.override);
      } else {
        bound2 = num7;
        if (null != top.offset) {
          let _Math5 = Math;
          bound2 = Math.max(0, num7 + top.offset);
        }
      }
      num9 = bound2;
    }
    tmp34 = num9;
  }
  let bottom;
  if (safeAreasConfig != null) {
    bottom = safeAreasConfig.bottom;
  }
  let num10;
  if (rect != null) {
    num10 = rect.bottom;
  }
  if (num10 == null) {
    num10 = 0;
  }
  tmp37 = num10;
  if (null != bottom) {
    let num12 = 0;
    if (!bottom.disable) {
      let bound3;
      if (null != bottom.override) {
        let _Math8 = Math;
        bound3 = Math.max(0, bottom.override);
      } else {
        bound3 = num10;
        if (null != bottom.offset) {
          let _Math7 = Math;
          bound3 = Math.max(0, num10 + bottom.offset);
        }
      }
      num12 = bound3;
    }
    tmp37 = num12;
  }
  const obj5 = { applicationId, shellUrl: url, iframeUrl: memo1, framePolicy, frameInsets: rect1, waitForPreviewContent };
  url = undefined;
  const tmp8Result = activityUrl(tmp3[26]);
  if (tmp19 != null) {
    url = tmp19.url;
  }
  if (url == null) {
    url = null;
  }
  const tmp8ResultResult = tmp8Result(obj5);
  closure_18 = tmp42;
  ref = obj2.useRef(null);
  const items10 = [iframeId];
  const effect3 = obj2.useEffect(() => {
    const obj = embeddedWebViewFocus;
    return obj.registerEmbeddedWebViewFocus(iframeId, () => {
      const current = ref.current;
      let focus;
      if (current != null) {
        focus = current.requestFocus();
      }
      return focus;
    });
  }, items10);
  const useCallback = obj2.useCallback;
  let closure_0 = isPipOrGridMode(function*(arg0, value) {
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
        return { value: "JSON", done: null };
      }
    } else {
      let c3;
      try {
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
            let closure_2 = tmp;
            let closure_1 = tmp4;
            c3 = 1;
            c4 = 2;
            c5 = 1;
            const obj4 = { value: memo.injectJavaScript(closure_0), done: false };
            return obj4;
          }
        } else {
          if (1 === c4) {
            c3 = 0;
            const current = ref.current;
            if (current != null) {
              current.injectJavaScript(closure_0);
            }
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            c5 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            c3 = 0;
          }
          c5 = 3;
          return { value: "JSON", done: null };
        }
      } catch (tmp12) {
        if (0 === c3) {
          c5 = 3;
          throw tmp12;
        } else {
          c4 = 1;
        }
      }
    }
  });
  const items11 = [memo];
  callback3 = useCallback(function() {
    return closure_0(...arguments);
  }, items11);
  let tmp47 = null;
  const useSyncIframeColorScheme = tmp2(tmp3[22]).useSyncIframeColorScheme;
  tmp2(tmp3[22]);
  if (null != tmp8ResultResult) {
    tmp47 = callback3;
  }
  syncIframeColorScheme = useSyncIframeColorScheme(str2, tmp47);
  origin = undefined;
  if (memo1 != null) {
    origin = memo1.origin;
  }
  const items12 = [rect, isPipOrGridMode, null != tmp8ResultResult, memo, origin, safeAreasConfig, callback3];
  callback4 = obj2.useCallback(() => {
    let obj2;
    let tmp10;
    let tmp15;
    let tmp20;
    const tmp = closure_18;
    if (tmp) {
      if (null != memo) {
        if (null != origin) {
          rect = isPipOrGridMode ? { top: 0, bottom: 0, left: 0, right: 0 } : rect;
          const rect2 = safeAreasConfig;
          let left;
          if (safeAreasConfig != null) {
            left = rect2.left;
          }
          let num;
          if (rect != null) {
            num = rect.left;
          }
          if (num == null) {
            num = 0;
          }
          let tmp5 = num;
          if (null != left) {
            let num3 = 0;
            if (!left.disable) {
              let bound;
              if (null != left.override) {
                const _Math2 = Math;
                bound = Math.max(0, left.override);
              } else {
                bound = num;
                if (null != left.offset) {
                  const _Math = Math;
                  bound = Math.max(0, num + left.offset);
                }
              }
              num3 = bound;
            }
            tmp5 = num3;
          }
          const rect1 = { left: tmp5, right: tmp10, top: tmp15, bottom: tmp20 };
          let right;
          if (rect2 != null) {
            right = rect2.right;
          }
          let num4;
          if (rect != null) {
            num4 = rect.right;
          }
          if (num4 == null) {
            num4 = 0;
          }
          tmp10 = num4;
          if (null != right) {
            let num6 = 0;
            if (!right.disable) {
              let bound1;
              if (null != right.override) {
                const _Math4 = Math;
                bound1 = Math.max(0, right.override);
              } else {
                bound1 = num4;
                if (null != right.offset) {
                  const _Math3 = Math;
                  bound1 = Math.max(0, num4 + right.offset);
                }
              }
              num6 = bound1;
            }
            tmp10 = num6;
          }
          let top;
          if (rect2 != null) {
            top = rect2.top;
          }
          let num7;
          if (rect != null) {
            num7 = rect.top;
          }
          if (num7 == null) {
            num7 = 0;
          }
          tmp15 = num7;
          if (null != top) {
            let num9 = 0;
            if (!top.disable) {
              let bound2;
              if (null != top.override) {
                const _Math6 = Math;
                bound2 = Math.max(0, top.override);
              } else {
                bound2 = num7;
                if (null != top.offset) {
                  const _Math5 = Math;
                  bound2 = Math.max(0, num7 + top.offset);
                }
              }
              num9 = bound2;
            }
            tmp15 = num9;
          }
          let bottom;
          if (rect2 != null) {
            bottom = rect2.bottom;
          }
          let num10;
          if (rect != null) {
            num10 = rect.bottom;
          }
          if (num10 == null) {
            num10 = 0;
          }
          tmp20 = num10;
          if (null != bottom) {
            let num12 = 0;
            if (!bottom.disable) {
              let bound3;
              if (null != bottom.override) {
                const _Math8 = Math;
                bound3 = Math.max(0, bottom.override);
              } else {
                bound3 = num10;
                if (null != bottom.offset) {
                  const _Math7 = Math;
                  bound3 = Math.max(0, num10 + bottom.offset);
                }
              }
              num12 = bound3;
            }
            tmp20 = num12;
          }
          const obj = { type: "safeAreaUpdateEvent", data: obj2 };
          obj2 = { insets: rect1 };
          callback3(getPostMessageJavaScriptDefault(obj, tmp28));
        }
      }
    }
  }, items12);
  const items13 = [callback4];
  const effect4 = obj2.useEffect(() => {
    callback4();
  }, items13);
  const items14 = [syncIframeColorScheme, callback4];
  let tmp53 = null;
  if (null != tmp8ResultResult) {
    tmp53 = null;
    if (null != tmp19) {
      const obj7 = { html: null, baseUrl: null };
      ({ html: obj12.html, url: obj12.baseUrl } = tmp19);
      const WebView = tmp2(tmp3[11]).WebView;
      const merged2 = Object.assign(tmp8ResultResult);
      tmp53 = <WebView style={tmp.webView} ref={ref} source={obj7} originWhitelist={["*"]} overScrollMode="never" scrollEnabled={false} cacheEnabled onError={callback} onLoad={tmp52} onLoadEnd={onLoadEnd} onContentProcessDidTerminate={callback2} onRenderProcessGone={callback1} webViewKey={iframeId} temporaryParentNodeTag={context} messagingWithWebViewKeyEnabled mediaPlaybackRequiresUserAction={false} ignoreSilentHardwareSwitch={ignoreSilentHardwareSwitch} allowsInlineMediaPlayback minimumFontSize={1} bounces={false} allowsProtectedMedia />;
    }
  }
  return tmp53;
}
const AnalyticEvents = Constants.AnalyticEvents;
let jsx = Fragment.jsx;
let closure_11 = createStyles.createStyles({ webView: { backgroundColor: "transparent" } });
let tmp2 = new LoggerDefault("BaseEmbeddedAppWebView");
let closure_12 = tmp2;
let result = size.fileFinishedImporting("modules/embedded_apps/native/components/BaseEmbeddedAppWebView.tsx");

export function BaseEmbeddedAppWebView(onLoadError) {
  let policy;
  let routerOrigin;
  onLoadError = onLoadError.onLoadError;
  const tmp = useEmbeddedAppCSPDefault(onLoadError.activityUrl);
  let closure_1 = tmp;
  const items = [tmp.status, onLoadError];
  const effect = react.useEffect(() => {
    if ("failed" === status.status) {
      onLoadError();
    }
  }, items);
  const status = tmp.status;
  if ("loading" !== status) {
    if ("failed" !== status) {
      if ("not-enforced" !== status) {
        if ("developer-served" !== status) {
          if ("ready" === status) {
            ({ policy, routerOrigin } = tmp);
            const merged = Object.assign(onLoadError);
            return <BaseEmbeddedAppWebViewContent framePolicy={{ policy, routerOrigin }} />;
          }
        }
      }
      const merged1 = Object.assign(onLoadError);
      return <BaseEmbeddedAppWebViewContent framePolicy={null} />;
    }
  }
  return null;
}
