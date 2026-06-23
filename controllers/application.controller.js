import Application from "../models/application.model.js";
import Job from "../models/job.model.js";

export const applyJob = async (req, res) => {
  try{
    const userId = req.id;
    const jobId = req.params.id;
    if(!jobId){
      return res.status(400).json({ message: "Job ID is required" });
    }

    //check if user has already applied for the job
    const existingApplication = await Application.findOne({ applicant: userId, job: jobId });
    if (existingApplication) {
      return res.status(400).json({ message: "You have already applied for this job" });
    }
    //check if the job exists or not
    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }
    //create a new application
    const newapplication = await Application.create({
      applicant: userId,
      job: jobId,
    });
    console.log("Found job:", job); // 👈 add this
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    job.applications.push(newapplication._id);
    await job.save();
    return res.status(201).json({ message: "Application submitted successfully" });

  } catch (error) {
    console.error("Error occurred while applying for job:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}

export const getAppliedJobs = async (req, res) => {
  try {
    const userId = req.id;
    const applications = await Application.find({
    applicant: userId,})
    .sort({ createdAt: -1 })
    .populate({
      path: "job",
      populate: {
        path: "company",
      },
    });
    if(!applications || applications.length === 0){
      return res.status(404).json({ message: "No applied jobs found" });
    }
    return res.status(200).json({ applications });
  }
  catch (error) {
    console.error("Error occurred while fetching applied jobs:", error);
    return res.status(500).json({ message: "Internal server error" });
  }

}

export const getApplicants = async (req, res) => {
  try {
    const jobId = req.params.id;
    console.log("jobId:", jobId); // 👈

    const job = await Job.findById(jobId).populate({
  path: "applications",
  populate: {
    path: "applicant",
    select: "-password"  // ✅ excludes password from response
  }
});

    console.log("job:", job);                           // 👈
    console.log("job.applications:", job.applications); // 👈

    if (!job) {
      return res.status(404).json({ message: "Job not found", success: false });
    }
    return res.status(200).json({ applicants: job.applications, success: true });
  } catch (error) {
    console.error("Error occurred while fetching applicants:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}
export const updateStatus = async (req, res) => {
  try {
    const applicationId = req.params.id;
    const { status } = req.body;
    if(!status){
      return res.status(400).json({ message: "Status is required" });
    }

    //find the application by application ID
    const application = await Application.findById(applicationId);
    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }
    //update the status
    application.status = status.toLowerCase();
    await application.save();
    return res.status(200).json({ message: "Application status updated successfully" });
  }
  catch (error) {
    console.error("Error occurred while updating application status:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}