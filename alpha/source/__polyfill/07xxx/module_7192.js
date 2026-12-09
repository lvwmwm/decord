// Module ID: 7192
// Function ID: 7193
// Dependencies: [7193, 7194, 7195, 7254, 7255, 7256, 7257, 7261, 7262, 7215, 7263, 7264, 7259, 7258, 7265, 7216, 7266]

// Module 7192
import ErrorMessages from "ErrorMessages" /* 7194 */;
import FlashList from "FlashList" /* 7195 */;
import _mod7215 from "module_7215" /* 7215 */;
import react from "react" /* 7216 */;
import _mod7254 from "module_7254" /* 7254 */;
import RenderTargetOptions from "RenderTargetOptions" /* 7255 */;
import react_nativeDefault from "react-native" /* 7256 */;
import _mod7257 from "module_7257" /* 7257 */;
import autoScroll from "autoScroll" /* 7258 */;
import JSFPSMonitor from "JSFPSMonitor" /* 7259 */;
import _mod7261 from "module_7261" /* 7261 */;
import _mod7262 from "module_7262" /* 7262 */;
import _mod7263 from "module_7263" /* 7263 */;
import react2 from "react" /* 7264 */;
import _modDef7265 from "module_7265" /* 7265 */;
import LayoutCommitObserver from "LayoutCommitObserver" /* 7266 */;
import react_native from "react-native" /* 7193 */;

if (react_native.isNewArch()) {
  exports.FlashList = FlashList.FlashList;
  exports.FlashListRef = _mod7254.FlashListRef;
  exports.FlashListProps = RenderTargetOptions.FlashListProps;
  exports.ListRenderItem = RenderTargetOptions.ListRenderItem;
  exports.ListRenderItemInfo = RenderTargetOptions.ListRenderItemInfo;
  exports.RenderTarget = RenderTargetOptions.RenderTarget;
  exports.RenderTargetOptions = RenderTargetOptions.RenderTargetOptions;
  exports.AnimatedFlashList = react_nativeDefault;
  exports.useBenchmark = _mod7257.useBenchmark;
  exports.BenchmarkParams = _mod7257.BenchmarkParams;
  exports.BenchmarkResult = _mod7257.BenchmarkResult;
  exports.useDataMultiplier = _mod7261.useDataMultiplier;
  exports.useFlatListBenchmark = _mod7262.useFlatListBenchmark;
  exports.FlatListBenchmarkParams = _mod7262.FlatListBenchmarkParams;
  exports.useLayoutState = _mod7215.useLayoutState;
  exports.useRecyclingState = _mod7263.useRecyclingState;
  exports.useMappingHelper = react2.useMappingHelper;
  exports.JSFPSMonitor = JSFPSMonitor.JSFPSMonitor;
  exports.JSFPSResult = JSFPSMonitor.JSFPSResult;
  exports.autoScroll = autoScroll.autoScroll;
  exports.Cancellable = autoScroll.Cancellable;
  exports.ViewToken = _modDef7265;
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
