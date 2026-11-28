const router = require("express").Router();

const LoggerController = require("../handlers/loggerController");

router.post("/client-errors", LoggerController.logClientError);

module.exports = router;
