// Module ID: 7134
// Function ID: 7135
// Dependencies: [7135, 7136, 7137, 7196, 7197, 7198, 7199, 7203, 7204, 7157, 7205, 7206, 7201, 7200, 7207, 7158, 7208]

// Module 7134
import ErrorMessages from "ErrorMessages" /* 7136 */;
import FlashList from "FlashList" /* 7137 */;
import _mod7157 from "module_7157" /* 7157 */;
import react from "react" /* 7158 */;
import _mod7196 from "module_7196" /* 7196 */;
import RenderTargetOptions from "RenderTargetOptions" /* 7197 */;
import react_nativeDefault from "react-native" /* 7198 */;
import _mod7199 from "module_7199" /* 7199 */;
import autoScroll from "autoScroll" /* 7200 */;
import JSFPSMonitor from "JSFPSMonitor" /* 7201 */;
import _mod7203 from "module_7203" /* 7203 */;
import _mod7204 from "module_7204" /* 7204 */;
import _mod7205 from "module_7205" /* 7205 */;
import react2 from "react" /* 7206 */;
import _modDef7207 from "module_7207" /* 7207 */;
import LayoutCommitObserver from "LayoutCommitObserver" /* 7208 */;
import react_native from "react-native" /* 7135 */;

if (react_native.isNewArch()) {
  exports.FlashList = FlashList.FlashList;
  exports.FlashListRef = _mod7196.FlashListRef;
  exports.FlashListProps = RenderTargetOptions.FlashListProps;
  exports.ListRenderItem = RenderTargetOptions.ListRenderItem;
  exports.ListRenderItemInfo = RenderTargetOptions.ListRenderItemInfo;
  exports.RenderTarget = RenderTargetOptions.RenderTarget;
  exports.RenderTargetOptions = RenderTargetOptions.RenderTargetOptions;
  exports.AnimatedFlashList = react_nativeDefault;
  exports.useBenchmark = _mod7199.useBenchmark;
  exports.BenchmarkParams = _mod7199.BenchmarkParams;
  exports.BenchmarkResult = _mod7199.BenchmarkResult;
  exports.useDataMultiplier = _mod7203.useDataMultiplier;
  exports.useFlatListBenchmark = _mod7204.useFlatListBenchmark;
  exports.FlatListBenchmarkParams = _mod7204.FlatListBenchmarkParams;
  exports.useLayoutState = _mod7157.useLayoutState;
  exports.useRecyclingState = _mod7205.useRecyclingState;
  exports.useMappingHelper = react2.useMappingHelper;
  exports.JSFPSMonitor = JSFPSMonitor.JSFPSMonitor;
  exports.JSFPSResult = JSFPSMonitor.JSFPSResult;
  exports.autoScroll = autoScroll.autoScroll;
  exports.Cancellable = autoScroll.Cancellable;
  exports.ViewToken = _modDef7207;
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
