// Module ID: 19809
// Function ID: 19810
// Name: MetricKitManager
// Dependencies: [7476, 2]

// Module 19809 (MetricKitManager)
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7476 */;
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
