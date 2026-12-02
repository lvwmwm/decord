// Module ID: 5569
// Function ID: 5570
// Dependencies: [5570, 5571, 5572, 5631, 5632, 5633, 5634, 5638, 5639, 5592, 5640, 5641, 5636, 5635, 5642, 5593, 5643]

// Module 5569
import ErrorMessages from "ErrorMessages" /* 5571 */;
import FlashList from "FlashList" /* 5572 */;
import _mod5592 from "module_5592" /* 5592 */;
import react from "react" /* 5593 */;
import _mod5631 from "module_5631" /* 5631 */;
import RenderTargetOptions from "RenderTargetOptions" /* 5632 */;
import react_nativeDefault from "react-native" /* 5633 */;
import _mod5634 from "module_5634" /* 5634 */;
import autoScroll from "autoScroll" /* 5635 */;
import JSFPSMonitor from "JSFPSMonitor" /* 5636 */;
import _mod5638 from "module_5638" /* 5638 */;
import _mod5639 from "module_5639" /* 5639 */;
import _mod5640 from "module_5640" /* 5640 */;
import react2 from "react" /* 5641 */;
import _modDef5642 from "module_5642" /* 5642 */;
import LayoutCommitObserver from "LayoutCommitObserver" /* 5643 */;
import react_native from "react-native" /* 5570 */;

if (react_native.isNewArch()) {
  exports.FlashList = FlashList.FlashList;
  exports.FlashListRef = _mod5631.FlashListRef;
  exports.FlashListProps = RenderTargetOptions.FlashListProps;
  exports.ListRenderItem = RenderTargetOptions.ListRenderItem;
  exports.ListRenderItemInfo = RenderTargetOptions.ListRenderItemInfo;
  exports.RenderTarget = RenderTargetOptions.RenderTarget;
  exports.RenderTargetOptions = RenderTargetOptions.RenderTargetOptions;
  exports.AnimatedFlashList = react_nativeDefault;
  exports.useBenchmark = _mod5634.useBenchmark;
  exports.BenchmarkParams = _mod5634.BenchmarkParams;
  exports.BenchmarkResult = _mod5634.BenchmarkResult;
  exports.useDataMultiplier = _mod5638.useDataMultiplier;
  exports.useFlatListBenchmark = _mod5639.useFlatListBenchmark;
  exports.FlatListBenchmarkParams = _mod5639.FlatListBenchmarkParams;
  exports.useLayoutState = _mod5592.useLayoutState;
  exports.useRecyclingState = _mod5640.useRecyclingState;
  exports.useMappingHelper = react2.useMappingHelper;
  exports.JSFPSMonitor = JSFPSMonitor.JSFPSMonitor;
  exports.JSFPSResult = JSFPSMonitor.JSFPSResult;
  exports.autoScroll = autoScroll.autoScroll;
  exports.Cancellable = autoScroll.Cancellable;
  exports.ViewToken = _modDef5642;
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
