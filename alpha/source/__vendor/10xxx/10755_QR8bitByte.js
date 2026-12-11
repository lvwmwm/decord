// Module ID: 10755
// Function ID: 10756
// Name: QR8bitByte
// Dependencies: [10756]

// Module 10755 (QR8bitByte)
import _mod10756 from "module_10756" /* 10756 */;

class QR8bitByte {
  constructor(data) {
    ({ mode: _mod10756.MODE_8BIT_BYTE, data });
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
