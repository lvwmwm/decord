// Module ID: 20234
// Function ID: 20235
// Name: MetricKitManager
// Dependencies: [7563, 2]

// Module 20234 (MetricKitManager)
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7563 */;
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
