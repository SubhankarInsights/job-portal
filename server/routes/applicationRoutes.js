const express = require("express");

const router = express.Router();

const auth = require(
  "../middleware/authMiddleware"
);

const {
  applyJob,
} = require(
  "../controllers/applicationController"
);

router.post(
  "/:jobId",
  auth,
  applyJob
);

module.exports = router;