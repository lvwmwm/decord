// Module ID: 20594
// Function ID: 20595
// Name: MetricKitManager
// Dependencies: [7690, 2]

// Module 20594 (MetricKitManager)
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7690 */;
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
