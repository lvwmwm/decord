// Module ID: 19874
// Function ID: 19875
// Name: VADPermission
// Dependencies: [19, 21, 19871, 5794, 1113, 2]

// Module 19874 (VADPermission)
import Fragment from "Fragment" /* 21 */;
import intl3 from "intl" /* 1113 */;
import AlertDefault from "Alert" /* 5794 */;
import PermissionActionCreatorsDefault from "PermissionActionCreators" /* 19871 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const Component = react.Component;
class VADPermission extends Component {
  constructor() {
    const applyArgumentsResult = HermesBuiltin.applyArguments(this, new.target);
    applyArgumentsResult.close = function close() {
      const obj = PermissionActionCreatorsDefault;
      obj.clearVADWarning();
    };
    return applyArgumentsResult;
  }
  render() {
    AlertDefault;
    const intl = intl3.intl;
    const intl2 = intl3.intl;
    return <tmp title={intl.string(intl3.t.NYklhr)} body={intl2.string(intl3.t.EJ26Oh)} onConfirm={this.close} />;
  }
}
const prototype = VADPermission.prototype;
const result = size.fileFinishedImporting("components_native/warnings/VADPermission.tsx");

export default VADPermission;
