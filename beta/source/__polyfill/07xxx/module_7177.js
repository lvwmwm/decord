// Module ID: 7177
// Function ID: 7178
// Dependencies: [7178, 7179, 7180, 7239, 7240, 7241, 7242, 7246, 7247, 7200, 7248, 7249, 7244, 7243, 7250, 7201, 7251]

// Module 7177
import ErrorMessages from "ErrorMessages" /* 7179 */;
import FlashList from "FlashList" /* 7180 */;
import _mod7200 from "module_7200" /* 7200 */;
import react from "react" /* 7201 */;
import _mod7239 from "module_7239" /* 7239 */;
import RenderTargetOptions from "RenderTargetOptions" /* 7240 */;
import react_nativeDefault from "react-native" /* 7241 */;
import _mod7242 from "module_7242" /* 7242 */;
import autoScroll from "autoScroll" /* 7243 */;
import JSFPSMonitor from "JSFPSMonitor" /* 7244 */;
import _mod7246 from "module_7246" /* 7246 */;
import _mod7247 from "module_7247" /* 7247 */;
import _mod7248 from "module_7248" /* 7248 */;
import react2 from "react" /* 7249 */;
import _modDef7250 from "module_7250" /* 7250 */;
import LayoutCommitObserver from "LayoutCommitObserver" /* 7251 */;
import react_native from "react-native" /* 7178 */;

if (react_native.isNewArch()) {
  exports.FlashList = FlashList.FlashList;
  exports.FlashListRef = _mod7239.FlashListRef;
  exports.FlashListProps = RenderTargetOptions.FlashListProps;
  exports.ListRenderItem = RenderTargetOptions.ListRenderItem;
  exports.ListRenderItemInfo = RenderTargetOptions.ListRenderItemInfo;
  exports.RenderTarget = RenderTargetOptions.RenderTarget;
  exports.RenderTargetOptions = RenderTargetOptions.RenderTargetOptions;
  exports.AnimatedFlashList = react_nativeDefault;
  exports.useBenchmark = _mod7242.useBenchmark;
  exports.BenchmarkParams = _mod7242.BenchmarkParams;
  exports.BenchmarkResult = _mod7242.BenchmarkResult;
  exports.useDataMultiplier = _mod7246.useDataMultiplier;
  exports.useFlatListBenchmark = _mod7247.useFlatListBenchmark;
  exports.FlatListBenchmarkParams = _mod7247.FlatListBenchmarkParams;
  exports.useLayoutState = _mod7200.useLayoutState;
  exports.useRecyclingState = _mod7248.useRecyclingState;
  exports.useMappingHelper = react2.useMappingHelper;
  exports.JSFPSMonitor = JSFPSMonitor.JSFPSMonitor;
  exports.JSFPSResult = JSFPSMonitor.JSFPSResult;
  exports.autoScroll = autoScroll.autoScroll;
  exports.Cancellable = autoScroll.Cancellable;
  exports.ViewToken = _modDef7250;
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
