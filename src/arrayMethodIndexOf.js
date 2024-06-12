'use strict';

/**
 * Implement improved version of indexOf method. It should correctly search for
 * NaN and undefined and return -1 if searchElement is not given. It should
 * also work for negative fromIndex handling -2 as a pre last element.
 */
function applyCustomIndexOf() {
  [].__proto__.indexOf2 = function(searchElement, fromIndex = 0) {
    const elem = searchElement;
    let elemRules = false;

    if (searchElement !== elem) {
      elemRules = true;
    }

    if (fromIndex < 0) {
      for (let i = this.length + fromIndex; i >= 0; i--) {
        if (searchElement === this[i] || elemRules) {
          return i;
        }
      }
    } else {
      for (let i = fromIndex; i < this.length; i++) {
        if (searchElement === this[i] || elemRules) {
          return i;
        }
      }
    }

    return -1;
  };
}

module.exports = applyCustomIndexOf;
