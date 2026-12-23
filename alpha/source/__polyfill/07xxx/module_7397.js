// Module ID: 7397
// Function ID: 7398
// Dependencies: [7398, 7399, 7400, 7459, 7460, 7461, 7462, 7466, 7467, 7420, 7468, 7469, 7464, 7463, 7470, 7421, 7471]

// Module 7397
import ErrorMessages from "ErrorMessages" /* 7399 */;
import FlashList from "FlashList" /* 7400 */;
import _mod7420 from "module_7420" /* 7420 */;
import react from "react" /* 7421 */;
import _mod7459 from "module_7459" /* 7459 */;
import RenderTargetOptions from "RenderTargetOptions" /* 7460 */;
import react_nativeDefault from "react-native" /* 7461 */;
import _mod7462 from "module_7462" /* 7462 */;
import autoScroll from "autoScroll" /* 7463 */;
import JSFPSMonitor from "JSFPSMonitor" /* 7464 */;
import _mod7466 from "module_7466" /* 7466 */;
import _mod7467 from "module_7467" /* 7467 */;
import _mod7468 from "module_7468" /* 7468 */;
import react2 from "react" /* 7469 */;
import _modDef7470 from "module_7470" /* 7470 */;
import LayoutCommitObserver from "LayoutCommitObserver" /* 7471 */;
import react_native from "react-native" /* 7398 */;

if (react_native.isNewArch()) {
  exports.FlashList = FlashList.FlashList;
  exports.FlashListRef = _mod7459.FlashListRef;
  exports.FlashListProps = RenderTargetOptions.FlashListProps;
  exports.ListRenderItem = RenderTargetOptions.ListRenderItem;
  exports.ListRenderItemInfo = RenderTargetOptions.ListRenderItemInfo;
  exports.RenderTarget = RenderTargetOptions.RenderTarget;
  exports.RenderTargetOptions = RenderTargetOptions.RenderTargetOptions;
  exports.AnimatedFlashList = react_nativeDefault;
  exports.useBenchmark = _mod7462.useBenchmark;
  exports.BenchmarkParams = _mod7462.BenchmarkParams;
  exports.BenchmarkResult = _mod7462.BenchmarkResult;
  exports.useDataMultiplier = _mod7466.useDataMultiplier;
  exports.useFlatListBenchmark = _mod7467.useFlatListBenchmark;
  exports.FlatListBenchmarkParams = _mod7467.FlatListBenchmarkParams;
  exports.useLayoutState = _mod7420.useLayoutState;
  exports.useRecyclingState = _mod7468.useRecyclingState;
  exports.useMappingHelper = react2.useMappingHelper;
  exports.JSFPSMonitor = JSFPSMonitor.JSFPSMonitor;
  exports.JSFPSResult = JSFPSMonitor.JSFPSResult;
  exports.autoScroll = autoScroll.autoScroll;
  exports.Cancellable = autoScroll.Cancellable;
  exports.ViewToken = _modDef7470;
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
