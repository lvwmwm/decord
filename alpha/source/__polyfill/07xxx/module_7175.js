// Module ID: 7175
// Function ID: 7176
// Dependencies: [7176, 7177, 7178, 7237, 7238, 7239, 7240, 7244, 7245, 7198, 7246, 7247, 7242, 7241, 7248, 7199, 7249]

// Module 7175
import ErrorMessages from "ErrorMessages" /* 7177 */;
import FlashList from "FlashList" /* 7178 */;
import _mod7198 from "module_7198" /* 7198 */;
import react from "react" /* 7199 */;
import _mod7237 from "module_7237" /* 7237 */;
import RenderTargetOptions from "RenderTargetOptions" /* 7238 */;
import react_nativeDefault from "react-native" /* 7239 */;
import _mod7240 from "module_7240" /* 7240 */;
import autoScroll from "autoScroll" /* 7241 */;
import JSFPSMonitor from "JSFPSMonitor" /* 7242 */;
import _mod7244 from "module_7244" /* 7244 */;
import _mod7245 from "module_7245" /* 7245 */;
import _mod7246 from "module_7246" /* 7246 */;
import react2 from "react" /* 7247 */;
import _modDef7248 from "module_7248" /* 7248 */;
import LayoutCommitObserver from "LayoutCommitObserver" /* 7249 */;
import react_native from "react-native" /* 7176 */;

if (react_native.isNewArch()) {
  exports.FlashList = FlashList.FlashList;
  exports.FlashListRef = _mod7237.FlashListRef;
  exports.FlashListProps = RenderTargetOptions.FlashListProps;
  exports.ListRenderItem = RenderTargetOptions.ListRenderItem;
  exports.ListRenderItemInfo = RenderTargetOptions.ListRenderItemInfo;
  exports.RenderTarget = RenderTargetOptions.RenderTarget;
  exports.RenderTargetOptions = RenderTargetOptions.RenderTargetOptions;
  exports.AnimatedFlashList = react_nativeDefault;
  exports.useBenchmark = _mod7240.useBenchmark;
  exports.BenchmarkParams = _mod7240.BenchmarkParams;
  exports.BenchmarkResult = _mod7240.BenchmarkResult;
  exports.useDataMultiplier = _mod7244.useDataMultiplier;
  exports.useFlatListBenchmark = _mod7245.useFlatListBenchmark;
  exports.FlatListBenchmarkParams = _mod7245.FlatListBenchmarkParams;
  exports.useLayoutState = _mod7198.useLayoutState;
  exports.useRecyclingState = _mod7246.useRecyclingState;
  exports.useMappingHelper = react2.useMappingHelper;
  exports.JSFPSMonitor = JSFPSMonitor.JSFPSMonitor;
  exports.JSFPSResult = JSFPSMonitor.JSFPSResult;
  exports.autoScroll = autoScroll.autoScroll;
  exports.Cancellable = autoScroll.Cancellable;
  exports.ViewToken = _modDef7248;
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
