// Module ID: 20243
// Function ID: 20244
// Name: MetricKitManager
// Dependencies: [7565, 2]

// Module 20243 (MetricKitManager)
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7565 */;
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
