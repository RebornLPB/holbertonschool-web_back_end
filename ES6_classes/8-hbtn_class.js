export default class HolbertonClass {
  constructor(size, location) {
    if (typeof size !== 'number') {
      throw new TypeError('Size should be a number');
    }
    if (typeof location !== 'string') {
      throw new TypeError('Location should be a string');
    }
    this._size = size;
    this._location = location;
  }

  [Symbol.toPrimitive](value) {
    if (value === 'number') return this._size;
    if (value === 'string') return this._location;
    return this;
  }
}
