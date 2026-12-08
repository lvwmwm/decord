// Module ID: 7178
// Function ID: 7179
// Dependencies: [7179, 7180, 7181, 7240, 7241, 7242, 7243, 7247, 7248, 7201, 7249, 7250, 7245, 7244, 7251, 7202, 7252]

// Module 7178
import ErrorMessages from "ErrorMessages" /* 7180 */;
import FlashList from "FlashList" /* 7181 */;
import _mod7201 from "module_7201" /* 7201 */;
import react from "react" /* 7202 */;
import _mod7240 from "module_7240" /* 7240 */;
import RenderTargetOptions from "RenderTargetOptions" /* 7241 */;
import react_nativeDefault from "react-native" /* 7242 */;
import _mod7243 from "module_7243" /* 7243 */;
import autoScroll from "autoScroll" /* 7244 */;
import JSFPSMonitor from "JSFPSMonitor" /* 7245 */;
import _mod7247 from "module_7247" /* 7247 */;
import _mod7248 from "module_7248" /* 7248 */;
import _mod7249 from "module_7249" /* 7249 */;
import react2 from "react" /* 7250 */;
import _modDef7251 from "module_7251" /* 7251 */;
import LayoutCommitObserver from "LayoutCommitObserver" /* 7252 */;
import react_native from "react-native" /* 7179 */;

if (react_native.isNewArch()) {
  exports.FlashList = FlashList.FlashList;
  exports.FlashListRef = _mod7240.FlashListRef;
  exports.FlashListProps = RenderTargetOptions.FlashListProps;
  exports.ListRenderItem = RenderTargetOptions.ListRenderItem;
  exports.ListRenderItemInfo = RenderTargetOptions.ListRenderItemInfo;
  exports.RenderTarget = RenderTargetOptions.RenderTarget;
  exports.RenderTargetOptions = RenderTargetOptions.RenderTargetOptions;
  exports.AnimatedFlashList = react_nativeDefault;
  exports.useBenchmark = _mod7243.useBenchmark;
  exports.BenchmarkParams = _mod7243.BenchmarkParams;
  exports.BenchmarkResult = _mod7243.BenchmarkResult;
  exports.useDataMultiplier = _mod7247.useDataMultiplier;
  exports.useFlatListBenchmark = _mod7248.useFlatListBenchmark;
  exports.FlatListBenchmarkParams = _mod7248.FlatListBenchmarkParams;
  exports.useLayoutState = _mod7201.useLayoutState;
  exports.useRecyclingState = _mod7249.useRecyclingState;
  exports.useMappingHelper = react2.useMappingHelper;
  exports.JSFPSMonitor = JSFPSMonitor.JSFPSMonitor;
  exports.JSFPSResult = JSFPSMonitor.JSFPSResult;
  exports.autoScroll = autoScroll.autoScroll;
  exports.Cancellable = autoScroll.Cancellable;
  exports.ViewToken = _modDef7251;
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
