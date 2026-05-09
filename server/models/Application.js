const mongoose = require("mongoose");

const applicationSchema =
  new mongoose.Schema(
    {
      candidateId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },

      jobId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Job",
      },

      status: {
        type: String,
        default: "pending",
      },
    },
    {
      timestamps: true,
    }
  );

module.exports = mongoose.model(
  "Application",
  applicationSchema
);