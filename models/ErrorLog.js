const mongoose = require("mongoose");

const errorLogSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      default: "client_error",
      index: true,
    },

    url: String,
    method: String,

    code: String,
    message: {
      type: String,
      required: true,
    },

    status: Number,
    statusText: String,

    page: String,

    userAgent: String,
    online: Boolean,

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    ip: String,

    timestamp: {
      type: Date,
      default: Date.now,
      index: true,
    },
  },
  {
    timestamps: true,
  },
);

errorLogSchema.index({ timestamp: -1 });
errorLogSchema.index({ url: 1, timestamp: -1 });
errorLogSchema.index({ code: 1, timestamp: -1 });

module.exports = mongoose.model("ErrorLog", errorLogSchema);
