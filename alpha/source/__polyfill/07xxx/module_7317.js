// Module ID: 7317
// Function ID: 7318
// Dependencies: [7318, 7319, 7320, 7379, 7380, 7381, 7382, 7386, 7387, 7340, 7388, 7389, 7384, 7383, 7390, 7341, 7391]

// Module 7317
import ErrorMessages from "ErrorMessages" /* 7319 */;
import FlashList from "FlashList" /* 7320 */;
import _mod7340 from "module_7340" /* 7340 */;
import react from "react" /* 7341 */;
import _mod7379 from "module_7379" /* 7379 */;
import RenderTargetOptions from "RenderTargetOptions" /* 7380 */;
import react_nativeDefault from "react-native" /* 7381 */;
import _mod7382 from "module_7382" /* 7382 */;
import autoScroll from "autoScroll" /* 7383 */;
import JSFPSMonitor from "JSFPSMonitor" /* 7384 */;
import _mod7386 from "module_7386" /* 7386 */;
import _mod7387 from "module_7387" /* 7387 */;
import _mod7388 from "module_7388" /* 7388 */;
import react2 from "react" /* 7389 */;
import _modDef7390 from "module_7390" /* 7390 */;
import LayoutCommitObserver from "LayoutCommitObserver" /* 7391 */;
import react_native from "react-native" /* 7318 */;

if (react_native.isNewArch()) {
  exports.FlashList = FlashList.FlashList;
  exports.FlashListRef = _mod7379.FlashListRef;
  exports.FlashListProps = RenderTargetOptions.FlashListProps;
  exports.ListRenderItem = RenderTargetOptions.ListRenderItem;
  exports.ListRenderItemInfo = RenderTargetOptions.ListRenderItemInfo;
  exports.RenderTarget = RenderTargetOptions.RenderTarget;
  exports.RenderTargetOptions = RenderTargetOptions.RenderTargetOptions;
  exports.AnimatedFlashList = react_nativeDefault;
  exports.useBenchmark = _mod7382.useBenchmark;
  exports.BenchmarkParams = _mod7382.BenchmarkParams;
  exports.BenchmarkResult = _mod7382.BenchmarkResult;
  exports.useDataMultiplier = _mod7386.useDataMultiplier;
  exports.useFlatListBenchmark = _mod7387.useFlatListBenchmark;
  exports.FlatListBenchmarkParams = _mod7387.FlatListBenchmarkParams;
  exports.useLayoutState = _mod7340.useLayoutState;
  exports.useRecyclingState = _mod7388.useRecyclingState;
  exports.useMappingHelper = react2.useMappingHelper;
  exports.JSFPSMonitor = JSFPSMonitor.JSFPSMonitor;
  exports.JSFPSResult = JSFPSMonitor.JSFPSResult;
  exports.autoScroll = autoScroll.autoScroll;
  exports.Cancellable = autoScroll.Cancellable;
  exports.ViewToken = _modDef7390;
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
