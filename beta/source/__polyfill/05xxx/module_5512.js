// Module ID: 5512
// Function ID: 5513
// Dependencies: [5513, 5514, 5515, 5574, 5575, 5576, 5577, 5581, 5582, 5535, 5583, 5584, 5579, 5578, 5585, 5536, 5586]

// Module 5512
import ErrorMessages from "ErrorMessages" /* 5514 */;
import FlashList from "FlashList" /* 5515 */;
import _mod5535 from "module_5535" /* 5535 */;
import react from "react" /* 5536 */;
import _mod5574 from "module_5574" /* 5574 */;
import RenderTargetOptions from "RenderTargetOptions" /* 5575 */;
import react_nativeDefault from "react-native" /* 5576 */;
import _mod5577 from "module_5577" /* 5577 */;
import autoScroll from "autoScroll" /* 5578 */;
import JSFPSMonitor from "JSFPSMonitor" /* 5579 */;
import _mod5581 from "module_5581" /* 5581 */;
import _mod5582 from "module_5582" /* 5582 */;
import _mod5583 from "module_5583" /* 5583 */;
import react2 from "react" /* 5584 */;
import _modDef5585 from "module_5585" /* 5585 */;
import LayoutCommitObserver from "LayoutCommitObserver" /* 5586 */;
import react_native from "react-native" /* 5513 */;

if (react_native.isNewArch()) {
  exports.FlashList = FlashList.FlashList;
  exports.FlashListRef = _mod5574.FlashListRef;
  exports.FlashListProps = RenderTargetOptions.FlashListProps;
  exports.ListRenderItem = RenderTargetOptions.ListRenderItem;
  exports.ListRenderItemInfo = RenderTargetOptions.ListRenderItemInfo;
  exports.RenderTarget = RenderTargetOptions.RenderTarget;
  exports.RenderTargetOptions = RenderTargetOptions.RenderTargetOptions;
  exports.AnimatedFlashList = react_nativeDefault;
  exports.useBenchmark = _mod5577.useBenchmark;
  exports.BenchmarkParams = _mod5577.BenchmarkParams;
  exports.BenchmarkResult = _mod5577.BenchmarkResult;
  exports.useDataMultiplier = _mod5581.useDataMultiplier;
  exports.useFlatListBenchmark = _mod5582.useFlatListBenchmark;
  exports.FlatListBenchmarkParams = _mod5582.FlatListBenchmarkParams;
  exports.useLayoutState = _mod5535.useLayoutState;
  exports.useRecyclingState = _mod5583.useRecyclingState;
  exports.useMappingHelper = react2.useMappingHelper;
  exports.JSFPSMonitor = JSFPSMonitor.JSFPSMonitor;
  exports.JSFPSResult = JSFPSMonitor.JSFPSResult;
  exports.autoScroll = autoScroll.autoScroll;
  exports.Cancellable = autoScroll.Cancellable;
  exports.ViewToken = _modDef5585;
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
