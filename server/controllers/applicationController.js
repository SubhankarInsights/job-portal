const Application = require(
  "../models/Application"
);

exports.applyJob = async (
  req,
  res
) => {
  try {
    const application =
      await Application.create({
        candidateId: req.user.id,
        jobId: req.params.jobId,
      });

    res.status(201).json(
      application
    );
  } catch (error) {
    res.status(500).json(error);
  }
};