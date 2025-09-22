const chai = require("chai");
let assert = chai.assert;
const ConvertHandler = require("../controllers/convertHandler.js");

let convertHandler = new ConvertHandler();

suite("Unit Tests", function () {
  test("convertHandler should correctly read a whole number input.", function (done) {
    assert.equal(convertHandler.getNum("32L"), 32);
    assert.equal(convertHandler.getNum("5mi"), 5);
    assert.equal(convertHandler.getNum("100kg"), 100);
    done();
  });

  test("convertHandler should correctly read a decimal number input.", function (done) {
    assert.equal(convertHandler.getNum("3.2kg"), 3.2);
    assert.equal(convertHandler.getNum("0.5L"), 0.5);
    done();
  });

  test("convertHandler should correctly read a fractional input.", function (done) {
    assert.equal(convertHandler.getNum("1/2L"), 0.5);
    assert.equal(convertHandler.getNum("5/4kg"), 1.25);
    done();
  });

  test("convertHandler should correctly read a fractional input with a decimal.", function (done) {
    assert.equal(convertHandler.getNum("5.4/3lbs"), 1.8);
    assert.equal(convertHandler.getNum("10.5/2mi"), 5.25);
    done();
  });

  test("convertHandler should correctly return an error on a double-fraction (i.e. 3/2/3)", function (done) {
    assert.equal(convertHandler.getNum("3/2/3kg"), null);
    assert.equal(convertHandler.getNum("5/4/2L"), null);
    done();
  });

  test("convertHandler should correctly default to a numerical input of 1 when no numerical input is provided.", function (done) {
    assert.equal(convertHandler.getNum("gal"), 1);
    assert.equal(convertHandler.getNum("L"), 1);
    done();
  });

  test("convertHandler should correctly read each valid input unit.", function (done) {
    const units = ["gal", "L", "mi", "km", "lbs", "kg"];
    units.forEach((unit) =>
      assert.equal(
        convertHandler.getUnit("4" + unit.toLocaleLowerCase()),
        unit.toLocaleLowerCase()
      )
    );

    done();
  });

  test("convertHandler should correctly return an error for an invalid input unit.", function (done) {
    assert.equal(convertHandler.getUnit("32g"), null);
    assert.equal(convertHandler.getUnit("10meters"), null);
    done();
  });

  test("convertHandler should return the correct return unit for each valid input unit.", function (done) {
    const inputUnits = ["gal", "L", "mi", "km", "lbs", "kg"];
    const returnUnits = ["L", "gal", "km", "mi", "kg", "lbs"];

    inputUnits.forEach((inputUnit, index) =>
      assert.equal(convertHandler.getReturnUnit(inputUnit), returnUnits[index])
    );

    done();
  });

  test("convertHandler should correctly return the spelled-out string unit for each valid input unit.", function (done) {
    const inputUnits = ["gal", "L", "mi", "km", "lbs", "kg"];
    const returnUnits = [
      "gallons",
      "liters",
      "miles",
      "kilometers",
      "pounds",
      "kilograms",
    ];

    inputUnits.forEach((inputUnit, index) =>
      assert.equal(
        convertHandler.spellOutUnit(inputUnit.toLocaleLowerCase()),
        returnUnits[index]
      )
    );

    done();
  });

  test("convertHandler should correctly convert gal to L.", function (done) {
    assert.approximately(convertHandler.convert(1, "gal"), 3.78541, 0.1);
    done();
  });

  test("convertHandler should correctly convert L to gal.", function (done) {
    assert.approximately(convertHandler.convert(1, "L"), 0.26417, 0.1);
    done();
  });

  test("convertHandler should correctly convert mi to km.", function (done) {
    assert.approximately(convertHandler.convert(1, "mi"), 1.60934, 0.1);
    done();
  });

  test("convertHandler should correctly convert km to mi.", function (done) {
    assert.approximately(convertHandler.convert(1, "km"), 0.62137, 0.1);
    done();
  });

  test("convertHandler should correctly convert lbs to kg.", function (done) {
    assert.approximately(convertHandler.convert(1, "lbs"), 0.45359, 0.1);
    done();
  });

  test("convertHandler should correctly convert kg to lbs.", function (done) {
    assert.approximately(convertHandler.convert(1, "kg"), 2.20462, 0.1);
    done();
  });
});
