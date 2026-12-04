// Module ID: 7199
// Function ID: 7200
// Dependencies: [7200, 7201, 7202, 7261, 7262, 7263, 7264, 7268, 7269, 7222, 7270, 7271, 7266, 7265, 7272, 7223, 7273]

// Module 7199
import ErrorMessages from "ErrorMessages" /* 7201 */;
import FlashList from "FlashList" /* 7202 */;
import _mod7222 from "module_7222" /* 7222 */;
import react from "react" /* 7223 */;
import _mod7261 from "module_7261" /* 7261 */;
import RenderTargetOptions from "RenderTargetOptions" /* 7262 */;
import react_nativeDefault from "react-native" /* 7263 */;
import _mod7264 from "module_7264" /* 7264 */;
import autoScroll from "autoScroll" /* 7265 */;
import JSFPSMonitor from "JSFPSMonitor" /* 7266 */;
import _mod7268 from "module_7268" /* 7268 */;
import _mod7269 from "module_7269" /* 7269 */;
import _mod7270 from "module_7270" /* 7270 */;
import react2 from "react" /* 7271 */;
import _modDef7272 from "module_7272" /* 7272 */;
import LayoutCommitObserver from "LayoutCommitObserver" /* 7273 */;
import react_native from "react-native" /* 7200 */;

if (react_native.isNewArch()) {
  exports.FlashList = FlashList.FlashList;
  exports.FlashListRef = _mod7261.FlashListRef;
  exports.FlashListProps = RenderTargetOptions.FlashListProps;
  exports.ListRenderItem = RenderTargetOptions.ListRenderItem;
  exports.ListRenderItemInfo = RenderTargetOptions.ListRenderItemInfo;
  exports.RenderTarget = RenderTargetOptions.RenderTarget;
  exports.RenderTargetOptions = RenderTargetOptions.RenderTargetOptions;
  exports.AnimatedFlashList = react_nativeDefault;
  exports.useBenchmark = _mod7264.useBenchmark;
  exports.BenchmarkParams = _mod7264.BenchmarkParams;
  exports.BenchmarkResult = _mod7264.BenchmarkResult;
  exports.useDataMultiplier = _mod7268.useDataMultiplier;
  exports.useFlatListBenchmark = _mod7269.useFlatListBenchmark;
  exports.FlatListBenchmarkParams = _mod7269.FlatListBenchmarkParams;
  exports.useLayoutState = _mod7222.useLayoutState;
  exports.useRecyclingState = _mod7270.useRecyclingState;
  exports.useMappingHelper = react2.useMappingHelper;
  exports.JSFPSMonitor = JSFPSMonitor.JSFPSMonitor;
  exports.JSFPSResult = JSFPSMonitor.JSFPSResult;
  exports.autoScroll = autoScroll.autoScroll;
  exports.Cancellable = autoScroll.Cancellable;
  exports.ViewToken = _modDef7272;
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
