const ErrorLog = require("../models/ErrorLog");

class LoggerService {
  async getLogs({ page = 1, limit = 50, code, method, status } = {}) {
    page = Math.max(1, Number(page) || 1);
    limit = Math.min(100, Math.max(1, Number(limit) || 50));

    const filter = {};

    if (code) filter.code = code;
    if (method) filter.method = method.toUpperCase();
    if (status) filter.status = Number(status);

    const [logs, total] = await Promise.all([
      ErrorLog.find(filter)
        .sort({ timestamp: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),

      ErrorLog.countDocuments(filter),
    ]);

    return {
      logs,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async logClientError(data, req) {
    const {
      type,
      url,
      method,
      code,
      message,
      status,
      statusText,
      timestamp,
      userAgent,
      online,
      page,
    } = data;

    if (!message) {
      throw new Error("Error message is required");
    }

    const log = await ErrorLog.create({
      type: type || "client_error",

      url: typeof url === "string" ? url.slice(0, 1000) : null,
      method: typeof method === "string" ? method.slice(0, 10) : null,

      code: typeof code === "string" ? code.slice(0, 100) : null,
      message: String(message).slice(0, 2000),

      status: Number.isInteger(status) ? status : null,
      statusText:
        typeof statusText === "string" ? statusText.slice(0, 200) : null,

      timestamp:
        timestamp && !Number.isNaN(Date.parse(timestamp))
          ? new Date(timestamp)
          : new Date(),

      userAgent:
        typeof userAgent === "string" ? userAgent.slice(0, 1000) : null,

      online: typeof online === "boolean" ? online : null,

      page: typeof page === "string" ? page.slice(0, 500) : null,

      userId: req.user?.userId || null,

      ip: req.ip,
    });

    return log;
  }
}

module.exports = new LoggerService();
