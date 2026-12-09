// Module ID: 19866
// Function ID: 19867
// Name: MetricKitManager
// Dependencies: [7533, 2]

// Module 19866 (MetricKitManager)
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7533 */;
import size from "module_2" /* 2 */;

class MetricKitManager extends AutomaticLifecycleManager {
  _initialize() {

  }
  _terminate() {

  }
}
const prototype = MetricKitManager.prototype;
const metricKitManager = new MetricKitManager();
const result = size.fileFinishedImporting("modules/metric_kit_tracker/native/MetricKitManager.android.tsx");

export default metricKitManager;
