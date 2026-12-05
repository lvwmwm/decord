// Module ID: 7174
// Function ID: 7175
// Dependencies: [7175, 7176, 7177, 7236, 7237, 7238, 7239, 7243, 7244, 7197, 7245, 7246, 7241, 7240, 7247, 7198, 7248]

// Module 7174
import ErrorMessages from "ErrorMessages" /* 7176 */;
import FlashList from "FlashList" /* 7177 */;
import _mod7197 from "module_7197" /* 7197 */;
import react from "react" /* 7198 */;
import _mod7236 from "module_7236" /* 7236 */;
import RenderTargetOptions from "RenderTargetOptions" /* 7237 */;
import react_nativeDefault from "react-native" /* 7238 */;
import _mod7239 from "module_7239" /* 7239 */;
import autoScroll from "autoScroll" /* 7240 */;
import JSFPSMonitor from "JSFPSMonitor" /* 7241 */;
import _mod7243 from "module_7243" /* 7243 */;
import _mod7244 from "module_7244" /* 7244 */;
import _mod7245 from "module_7245" /* 7245 */;
import react2 from "react" /* 7246 */;
import _modDef7247 from "module_7247" /* 7247 */;
import LayoutCommitObserver from "LayoutCommitObserver" /* 7248 */;
import react_native from "react-native" /* 7175 */;

if (react_native.isNewArch()) {
  exports.FlashList = FlashList.FlashList;
  exports.FlashListRef = _mod7236.FlashListRef;
  exports.FlashListProps = RenderTargetOptions.FlashListProps;
  exports.ListRenderItem = RenderTargetOptions.ListRenderItem;
  exports.ListRenderItemInfo = RenderTargetOptions.ListRenderItemInfo;
  exports.RenderTarget = RenderTargetOptions.RenderTarget;
  exports.RenderTargetOptions = RenderTargetOptions.RenderTargetOptions;
  exports.AnimatedFlashList = react_nativeDefault;
  exports.useBenchmark = _mod7239.useBenchmark;
  exports.BenchmarkParams = _mod7239.BenchmarkParams;
  exports.BenchmarkResult = _mod7239.BenchmarkResult;
  exports.useDataMultiplier = _mod7243.useDataMultiplier;
  exports.useFlatListBenchmark = _mod7244.useFlatListBenchmark;
  exports.FlatListBenchmarkParams = _mod7244.FlatListBenchmarkParams;
  exports.useLayoutState = _mod7197.useLayoutState;
  exports.useRecyclingState = _mod7245.useRecyclingState;
  exports.useMappingHelper = react2.useMappingHelper;
  exports.JSFPSMonitor = JSFPSMonitor.JSFPSMonitor;
  exports.JSFPSResult = JSFPSMonitor.JSFPSResult;
  exports.autoScroll = autoScroll.autoScroll;
  exports.Cancellable = autoScroll.Cancellable;
  exports.ViewToken = _modDef7247;
  exports.useFlashListContext = react.useFlashListContext;
  exports.LayoutCommitObserver = LayoutCommitObserver.LayoutCommitObserver;
  exports.LayoutCommitObserverProps = LayoutCommitObserver.LayoutCommitObserverProps;
} else {
  const _Error = Error;
  const self = this;
  const self2 = this;
  const error = new Error(ErrorMessages.ErrorMessages.flashListV2OnlySupportsNewArchitecture);
  throw error;
}
