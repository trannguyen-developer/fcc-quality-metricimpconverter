"use strict";

const expect = require("chai").expect;
const ConvertHandler = require("../controllers/convertHandler.js");

module.exports = function (app) {
  let convertHandler = new ConvertHandler();

  app.get("/api/convert", (req, res) => {
    try {
      const request = req.query.input;
      const initNum = convertHandler.getNum(request);
      const initUnit = convertHandler.getUnit(request);

      console.log("initNum", request, initNum, initUnit);

      if (!initUnit && !initNum) {
        return res.json("invalid number and unit");
      }

      if (!initNum) {
        return res.json("invalid number");
      }

      if (!initUnit) {
        return res.json("invalid unit");
      }

      const returnUnit = convertHandler.getReturnUnit(initUnit);
      const fullNameInitUnit = convertHandler.spellOutUnit(initUnit);
      const fullNameReturnUnit = convertHandler.spellOutUnit(returnUnit);
      const returnNum = convertHandler.convert(initNum, initUnit);
      const stringNotice = convertHandler.getString(
        initNum,
        fullNameInitUnit,
        returnNum,
        fullNameReturnUnit
      );

      res.json({
        initNum,
        initUnit: initUnit !== "l" ? initUnit : "L",
        returnNum,
        returnUnit: returnUnit !== "l" ? returnUnit : "L",
        string: stringNotice,
      });

      console.log("stringNotice", stringNotice);
    } catch (error) {
      console.log("error", error);
    }
  });
};
