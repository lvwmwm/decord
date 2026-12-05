// Module ID: 7201
// Function ID: 7202
// Dependencies: [7202, 7203, 7204, 7263, 7264, 7265, 7266, 7270, 7271, 7224, 7272, 7273, 7268, 7267, 7274, 7225, 7275]

// Module 7201
import ErrorMessages from "ErrorMessages" /* 7203 */;
import FlashList from "FlashList" /* 7204 */;
import _mod7224 from "module_7224" /* 7224 */;
import react from "react" /* 7225 */;
import _mod7263 from "module_7263" /* 7263 */;
import RenderTargetOptions from "RenderTargetOptions" /* 7264 */;
import react_nativeDefault from "react-native" /* 7265 */;
import _mod7266 from "module_7266" /* 7266 */;
import autoScroll from "autoScroll" /* 7267 */;
import JSFPSMonitor from "JSFPSMonitor" /* 7268 */;
import _mod7270 from "module_7270" /* 7270 */;
import _mod7271 from "module_7271" /* 7271 */;
import _mod7272 from "module_7272" /* 7272 */;
import react2 from "react" /* 7273 */;
import _modDef7274 from "module_7274" /* 7274 */;
import LayoutCommitObserver from "LayoutCommitObserver" /* 7275 */;
import react_native from "react-native" /* 7202 */;

if (react_native.isNewArch()) {
  exports.FlashList = FlashList.FlashList;
  exports.FlashListRef = _mod7263.FlashListRef;
  exports.FlashListProps = RenderTargetOptions.FlashListProps;
  exports.ListRenderItem = RenderTargetOptions.ListRenderItem;
  exports.ListRenderItemInfo = RenderTargetOptions.ListRenderItemInfo;
  exports.RenderTarget = RenderTargetOptions.RenderTarget;
  exports.RenderTargetOptions = RenderTargetOptions.RenderTargetOptions;
  exports.AnimatedFlashList = react_nativeDefault;
  exports.useBenchmark = _mod7266.useBenchmark;
  exports.BenchmarkParams = _mod7266.BenchmarkParams;
  exports.BenchmarkResult = _mod7266.BenchmarkResult;
  exports.useDataMultiplier = _mod7270.useDataMultiplier;
  exports.useFlatListBenchmark = _mod7271.useFlatListBenchmark;
  exports.FlatListBenchmarkParams = _mod7271.FlatListBenchmarkParams;
  exports.useLayoutState = _mod7224.useLayoutState;
  exports.useRecyclingState = _mod7272.useRecyclingState;
  exports.useMappingHelper = react2.useMappingHelper;
  exports.JSFPSMonitor = JSFPSMonitor.JSFPSMonitor;
  exports.JSFPSResult = JSFPSMonitor.JSFPSResult;
  exports.autoScroll = autoScroll.autoScroll;
  exports.Cancellable = autoScroll.Cancellable;
  exports.ViewToken = _modDef7274;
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
