// Module ID: 10842
// Function ID: 10843
// Name: QR8bitByte
// Dependencies: [10843]

// Module 10842 (QR8bitByte)
import _mod10843 from "module_10843" /* 10843 */;

class QR8bitByte {
  constructor(data) {
    ({ mode: _mod10843.MODE_8BIT_BYTE, data });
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
