// Module ID: 10697
// Function ID: 10698
// Name: QR8bitByte
// Dependencies: [10698]

// Module 10697 (QR8bitByte)
import _mod10698 from "module_10698" /* 10698 */;

class QR8bitByte {
  constructor(data) {
    ({ mode: _mod10698.MODE_8BIT_BYTE, data });
  }
}
const obj = {
  getLength(arg0) {
    return this.data.length;
  },
  write(put) {
    let length;
    const self = this;
    let num = 0;
    if (0 < this.data.length) {
      do {
        let data = self.data;
        let putResult = put.put(data.charCodeAt(num), 8);
        num = num + 1;
        length = self.data.length;
      } while (num < length);
    }
  }
};
QR8bitByte.prototype = obj;

export default QR8bitByte;
