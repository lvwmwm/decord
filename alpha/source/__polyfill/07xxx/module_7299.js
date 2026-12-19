// Module ID: 7299
// Function ID: 7300
// Dependencies: [7300, 7301, 7302, 7361, 7362, 7363, 7364, 7368, 7369, 7322, 7370, 7371, 7366, 7365, 7372, 7323, 7373]

// Module 7299
import ErrorMessages from "ErrorMessages" /* 7301 */;
import FlashList from "FlashList" /* 7302 */;
import _mod7322 from "module_7322" /* 7322 */;
import react from "react" /* 7323 */;
import _mod7361 from "module_7361" /* 7361 */;
import RenderTargetOptions from "RenderTargetOptions" /* 7362 */;
import react_nativeDefault from "react-native" /* 7363 */;
import _mod7364 from "module_7364" /* 7364 */;
import autoScroll from "autoScroll" /* 7365 */;
import JSFPSMonitor from "JSFPSMonitor" /* 7366 */;
import _mod7368 from "module_7368" /* 7368 */;
import _mod7369 from "module_7369" /* 7369 */;
import _mod7370 from "module_7370" /* 7370 */;
import react2 from "react" /* 7371 */;
import _modDef7372 from "module_7372" /* 7372 */;
import LayoutCommitObserver from "LayoutCommitObserver" /* 7373 */;
import react_native from "react-native" /* 7300 */;

if (react_native.isNewArch()) {
  exports.FlashList = FlashList.FlashList;
  exports.FlashListRef = _mod7361.FlashListRef;
  exports.FlashListProps = RenderTargetOptions.FlashListProps;
  exports.ListRenderItem = RenderTargetOptions.ListRenderItem;
  exports.ListRenderItemInfo = RenderTargetOptions.ListRenderItemInfo;
  exports.RenderTarget = RenderTargetOptions.RenderTarget;
  exports.RenderTargetOptions = RenderTargetOptions.RenderTargetOptions;
  exports.AnimatedFlashList = react_nativeDefault;
  exports.useBenchmark = _mod7364.useBenchmark;
  exports.BenchmarkParams = _mod7364.BenchmarkParams;
  exports.BenchmarkResult = _mod7364.BenchmarkResult;
  exports.useDataMultiplier = _mod7368.useDataMultiplier;
  exports.useFlatListBenchmark = _mod7369.useFlatListBenchmark;
  exports.FlatListBenchmarkParams = _mod7369.FlatListBenchmarkParams;
  exports.useLayoutState = _mod7322.useLayoutState;
  exports.useRecyclingState = _mod7370.useRecyclingState;
  exports.useMappingHelper = react2.useMappingHelper;
  exports.JSFPSMonitor = JSFPSMonitor.JSFPSMonitor;
  exports.JSFPSResult = JSFPSMonitor.JSFPSResult;
  exports.autoScroll = autoScroll.autoScroll;
  exports.Cancellable = autoScroll.Cancellable;
  exports.ViewToken = _modDef7372;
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
