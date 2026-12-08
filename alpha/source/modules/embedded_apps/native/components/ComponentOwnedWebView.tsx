// Module ID: 19848
// Function ID: 19849
// Name: ComponentOwnedWebView
// Dependencies: [19, 21, 14263, 14241, 14264, 2]
// Exports: default

// Module 19848 (ComponentOwnedWebView)
import Fragment from "Fragment" /* 21 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let closure_0;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/embedded_apps/native/components/ComponentOwnedWebView.tsx");

export default function ComponentOwnedWebView(iframeId) {
  iframeId = iframeId.iframeId;
  const onDisallowedNavigation = iframeId.onDisallowedNavigation;
  const onPageLoaded = iframeId.onPageLoaded;
  const contextSource = iframeId.contextSource;
  const activityUrl = iframeId.activityUrl;
  const applicationId = iframeId.applicationId;
  const merged = Object.assign(iframeId, Object.assign({ iframeId: 0, onDisallowedNavigation: 0, onPageLoaded: 0, contextSource: 0, activityUrl: 0, applicationId: 0 }));
  const items = [activityUrl];
  const memo = contextSource.useMemo(function() {
    try {
      const _URL = URL;
      const self = this;
      const self2 = this;
      const uRL = new URL(activityUrl);
      return uRL.origin;
    } catch (err) {
      return activityUrl;
    }
  }, items);
  const ref = contextSource.useRef(contextSource);
  let closure_7 = contextSource.useRef(memo);
  let closure_8 = contextSource.useRef(onDisallowedNavigation);
  let closure_9 = contextSource.useRef(onPageLoaded);
  const effect = contextSource.useEffect(() => {
    closure_9.current = onPageLoaded;
    ref.current = contextSource;
    closure_7.current = memo;
    closure_8.current = onDisallowedNavigation;
  });
  const items1 = [iframeId];
  const memo1 = contextSource.useMemo(() => onDisallowedNavigation(onPageLoaded[2])(), items1);
  const items2 = [iframeId, memo1];
  const effect1 = contextSource.useEffect(() => {
    let ref2;
    let ref3;
    const obj = {
      contextSource: ref.current,
      getOrigin() {
        return ref.current;
      },
      onDisallowedNavigation() {
        return ref2.current();
      },
      onPageLoaded() {
        const current = ref3.current;
        let currentResult;
        if (current != null) {
          currentResult = current();
        }
        return currentResult;
      },
      shellBridgeSecret: memo1
    };
    closure_0 = onDisallowedNavigation(onPageLoaded[3])(closure_0, obj);
    return () => closure_0.release();
  }, items2);
  let obj = { iframeId, shellBridgeSecret: memo1, activityUrl, applicationId };
  const BaseEmbeddedAppWebView = iframeId(onPageLoaded[4]).BaseEmbeddedAppWebView;
  const merged1 = Object.assign(merged);
  return activityUrl(BaseEmbeddedAppWebView, obj);
};
