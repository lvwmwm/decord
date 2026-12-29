// Module ID: 7398
// Function ID: 7399
// Dependencies: [7399, 7400, 7401, 7460, 7461, 7462, 7463, 7467, 7468, 7421, 7469, 7470, 7465, 7464, 7471, 7422, 7472]

// Module 7398
import ErrorMessages from "ErrorMessages" /* 7400 */;
import FlashList from "FlashList" /* 7401 */;
import _mod7421 from "module_7421" /* 7421 */;
import react from "react" /* 7422 */;
import _mod7460 from "module_7460" /* 7460 */;
import RenderTargetOptions from "RenderTargetOptions" /* 7461 */;
import react_nativeDefault from "react-native" /* 7462 */;
import _mod7463 from "module_7463" /* 7463 */;
import autoScroll from "autoScroll" /* 7464 */;
import JSFPSMonitor from "JSFPSMonitor" /* 7465 */;
import _mod7467 from "module_7467" /* 7467 */;
import _mod7468 from "module_7468" /* 7468 */;
import _mod7469 from "module_7469" /* 7469 */;
import react2 from "react" /* 7470 */;
import _modDef7471 from "module_7471" /* 7471 */;
import LayoutCommitObserver from "LayoutCommitObserver" /* 7472 */;
import react_native from "react-native" /* 7399 */;

if (react_native.isNewArch()) {
  exports.FlashList = FlashList.FlashList;
  exports.FlashListRef = _mod7460.FlashListRef;
  exports.FlashListProps = RenderTargetOptions.FlashListProps;
  exports.ListRenderItem = RenderTargetOptions.ListRenderItem;
  exports.ListRenderItemInfo = RenderTargetOptions.ListRenderItemInfo;
  exports.RenderTarget = RenderTargetOptions.RenderTarget;
  exports.RenderTargetOptions = RenderTargetOptions.RenderTargetOptions;
  exports.AnimatedFlashList = react_nativeDefault;
  exports.useBenchmark = _mod7463.useBenchmark;
  exports.BenchmarkParams = _mod7463.BenchmarkParams;
  exports.BenchmarkResult = _mod7463.BenchmarkResult;
  exports.useDataMultiplier = _mod7467.useDataMultiplier;
  exports.useFlatListBenchmark = _mod7468.useFlatListBenchmark;
  exports.FlatListBenchmarkParams = _mod7468.FlatListBenchmarkParams;
  exports.useLayoutState = _mod7421.useLayoutState;
  exports.useRecyclingState = _mod7469.useRecyclingState;
  exports.useMappingHelper = react2.useMappingHelper;
  exports.JSFPSMonitor = JSFPSMonitor.JSFPSMonitor;
  exports.JSFPSResult = JSFPSMonitor.JSFPSResult;
  exports.autoScroll = autoScroll.autoScroll;
  exports.Cancellable = autoScroll.Cancellable;
  exports.ViewToken = _modDef7471;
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
