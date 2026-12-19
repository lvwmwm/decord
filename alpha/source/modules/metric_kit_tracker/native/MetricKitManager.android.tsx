// Module ID: 20663
// Function ID: 20664
// Name: MetricKitManager
// Dependencies: [7687, 2]

// Module 20663 (MetricKitManager)
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7687 */;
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
