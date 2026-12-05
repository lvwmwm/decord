// Module ID: 20432
// Function ID: 20433
// Name: MetricKitManager
// Dependencies: [7589, 2]

// Module 20432 (MetricKitManager)
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7589 */;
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
