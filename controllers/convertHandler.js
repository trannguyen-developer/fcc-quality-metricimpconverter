function numberStringSplitter(input) {
  let number = input.match(/[.\d\/]+/g) || ["1"];
  let string = input.match(/[a-zA-Z]+/g)[0];

  return [number[0], string];
}

function checkDiv(possibleFraction) {
  let nums = possibleFraction.split("/");
  if (nums.length > 2) {
    return false;
  }
  return nums;
}

function ConvertHandler() {
  this.getNum = function (input) {
    let result = numberStringSplitter(input)[0];
    let nums = checkDiv(result);
    // [4]
    if (!nums) {
      return null;
    }
    let num1 = nums[0];
    let num2 = nums[1] || "1";
    result = parseFloat(num1) / parseFloat(num2);
    if (isNaN(num1) || isNaN(num2)) {
      return null;
    }
    return result;
  };

  this.getUnit = function (input) {
    let result;

    result = numberStringSplitter(input)[1].toLowerCase();
    const units = ["gal", "l", "mi", "km", "lbs", "kg"];
    if (!units.includes(result)) {
      return null;
    }
    return result;
  };

  this.getReturnUnit = function (initUnit) {
    let result;

    const lowerInitUnit = initUnit.toLowerCase();

    const convertUnit = {
      gal: "l",
      l: "gal",
      mi: "km",
      km: "mi",
      lbs: "kg",
      kg: "lbs",
    };

    result = convertUnit?.[lowerInitUnit];
    if (result === "l") {
      result = "L";
    }

    return result;
  };

  this.spellOutUnit = function (unit) {
    let result;
    // const lowerUnit = unit.toLowerCase();

    const fullNameUnit = {
      gal: "gallons",
      l: "liters",
      mi: "miles",
      km: "kilometers",
      lbs: "pounds",
      kg: "kilograms",
    };

    result = fullNameUnit?.[unit];

    return result;
  };

  this.convert = function (initNum, initUnit) {
    let result;

    const lowerUnit = initUnit.toLowerCase();

    const galToL = 3.78541;
    const LToGal = 1 / galToL;
    const lbsToKg = 0.453592;
    const kgToLbs = 1 / lbsToKg;
    const miToKm = 1.60934;
    const kmToMi = 1 / miToKm;

    const unitConvert = {
      gal: galToL,
      l: LToGal,
      mi: miToKm,
      km: kmToMi,
      lbs: lbsToKg,
      kg: kgToLbs,
    };

    const returnUnit = unitConvert?.[lowerUnit];

    result = Math.round(returnUnit * initNum * 1e5) / 1e5;

    return result;
  };

  this.getString = function (initNum, initUnit, returnNum, returnUnit) {
    let result;

    result = `${initNum} ${initUnit} converts to ${returnNum} ${returnUnit}`;

    return result;
  };
}

module.exports = ConvertHandler;
