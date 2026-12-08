export default class Currency {
  constructor(code, name) {
    if (typeof code !== 'string') {
      throw new TypeError('Code should be a string');
    }
    if (typeof name !== 'string') {
      throw new TypeError('Name should be a string');
    }
    this._code = code;
    this._name = name;
  }

  get code() {
    return this._code;
  }

  set code(value) {
    if (typeof value !== 'string') {
      throw new TypeError('Code should be a string');
    }
    this._code = value;
  }

  get name() {
    return this._name;
  }

  set name(value) {
    if (typeof value !== 'string') {
      throw new TypeError('Name should be a string');
    }
    this._name = value;
  }

  /**
   * Return the attributes in the following format: name(code).
   */
  displayFullCurrency() {
    return `${this._name} (${this._code})`;
  }
}
