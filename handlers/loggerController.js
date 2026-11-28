const LoggerService = require("../services/loggerService");

class LoggerController {
  async logClientError(req, res, next) {
    try {
      await LoggerService.logClientError(req.body, req);

      return res.status(201).json({
        success: true,
        message: "Error logged successfully",
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new LoggerController();
