// Module ID: 7395
// Function ID: 7396
// Dependencies: [7396, 7397, 7398, 7457, 7458, 7459, 7460, 7464, 7465, 7418, 7466, 7467, 7462, 7461, 7468, 7419, 7469]

// Module 7395
import ErrorMessages from "ErrorMessages" /* 7397 */;
import FlashList from "FlashList" /* 7398 */;
import _mod7418 from "module_7418" /* 7418 */;
import react from "react" /* 7419 */;
import _mod7457 from "module_7457" /* 7457 */;
import RenderTargetOptions from "RenderTargetOptions" /* 7458 */;
import react_nativeDefault from "react-native" /* 7459 */;
import _mod7460 from "module_7460" /* 7460 */;
import autoScroll from "autoScroll" /* 7461 */;
import JSFPSMonitor from "JSFPSMonitor" /* 7462 */;
import _mod7464 from "module_7464" /* 7464 */;
import _mod7465 from "module_7465" /* 7465 */;
import _mod7466 from "module_7466" /* 7466 */;
import react2 from "react" /* 7467 */;
import _modDef7468 from "module_7468" /* 7468 */;
import LayoutCommitObserver from "LayoutCommitObserver" /* 7469 */;
import react_native from "react-native" /* 7396 */;

if (react_native.isNewArch()) {
  exports.FlashList = FlashList.FlashList;
  exports.FlashListRef = _mod7457.FlashListRef;
  exports.FlashListProps = RenderTargetOptions.FlashListProps;
  exports.ListRenderItem = RenderTargetOptions.ListRenderItem;
  exports.ListRenderItemInfo = RenderTargetOptions.ListRenderItemInfo;
  exports.RenderTarget = RenderTargetOptions.RenderTarget;
  exports.RenderTargetOptions = RenderTargetOptions.RenderTargetOptions;
  exports.AnimatedFlashList = react_nativeDefault;
  exports.useBenchmark = _mod7460.useBenchmark;
  exports.BenchmarkParams = _mod7460.BenchmarkParams;
  exports.BenchmarkResult = _mod7460.BenchmarkResult;
  exports.useDataMultiplier = _mod7464.useDataMultiplier;
  exports.useFlatListBenchmark = _mod7465.useFlatListBenchmark;
  exports.FlatListBenchmarkParams = _mod7465.FlatListBenchmarkParams;
  exports.useLayoutState = _mod7418.useLayoutState;
  exports.useRecyclingState = _mod7466.useRecyclingState;
  exports.useMappingHelper = react2.useMappingHelper;
  exports.JSFPSMonitor = JSFPSMonitor.JSFPSMonitor;
  exports.JSFPSResult = JSFPSMonitor.JSFPSResult;
  exports.autoScroll = autoScroll.autoScroll;
  exports.Cancellable = autoScroll.Cancellable;
  exports.ViewToken = _modDef7468;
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
