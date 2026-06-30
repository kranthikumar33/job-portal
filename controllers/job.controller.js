import Job from "../models/job.model.js";

//Admin job posting
export const postJob = async (req, res) => {
  try {
    const { title, description, requirements, location, salary, jobType, companyId, position, experience } = req.body;
    const userId = req.id;
    if (!title || !description || !requirements || !location || !salary || !jobType || !companyId || !position || !experience) {
      return res.status(400).json({ message: "All fields are required", success: false });
    }
    const job = await Job.create({
      title,
      description,
      requirements: Array.isArray(requirements) ? requirements : requirements.split(","),
      location,
      salary: Number(salary),
      jobType,
      company: companyId,
      position,
      experience,           // ✅ fixed: was experienceLevel (not in schema)
      created_by: userId,
    });
    res.status(201).json({ message: "Job posted successfully", success: true, job });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", success: false });
  }
};

export const getAllJobs = async (req, res) => {
  try {
    const keyword = req.query.keyword || "";
    const query = {           // ✅ fixed: added missing {}
      $or: [
        { title: { $regex: keyword, $options: "i" } },
        { description: { $regex: keyword, $options: "i" } },
        
      ],
    };
    const jobs = await Job.find(query).populate({ path: "company" }).sort({ createdAt: -1 });
    if (!jobs || jobs.length === 0) {
      return res.status(404).json({ message: "No jobs found", success: false });
    }
    res.status(200).json({ message: "Jobs fetched successfully", success: true, jobs });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", success: false });
  }
};

//users
export const getJobById = async (req, res) => {
  try {
    const jobId = req.params.id;
    const job = await Job.findById(jobId).populate("company");
    if (!job) {
      return res.status(404).json({ message: "Job not found", success: false });
    }
    res.status(200).json({ message: "Job fetched successfully", success: true, job });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", success: false });
  }
};

//Admin job created
export const getAdminJob = async (req, res) => {
  try {
    const adminId = req.id;
    const jobs = await Job.find({ created_by: adminId }).populate("company");
    if (!jobs || jobs.length === 0) {
      return res.status(404).json({ message: "No jobs found", success: false });
    }
    res.status(200).json({ message: "Jobs fetched successfully", success: true, jobs });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", success: false });
  }
};

export const deleteJob = async (req, res) => {
  try {
    const job = await Job.findOneAndDelete({
      _id: req.params.id,
      created_by: req.id, // ensure recruiter can only delete their own jobs
    });
    if (!job) {
      return res.status(404).json({ message: "Job not found", success: false });
    }
    res.status(200).json({ message: "Job deleted successfully", success: true });
  } catch (error) {
    res.status(500).json({ message: "Server error", success: false });
  }
};

export const updateJob = async (req, res) => {
  try {
    const { title, description, requirements, location, salary, jobType, position, experience } = req.body;

    const updateData = {};
    if (title) updateData.title = title;
    if (description) updateData.description = description;
    if (requirements) {
      updateData.requirements = Array.isArray(requirements)
        ? requirements
        : requirements.split(",").map((r) => r.trim());
    }
    if (location) updateData.location = location;
    if (salary) updateData.salary = Number(salary);
    if (jobType) updateData.jobType = jobType;
    if (position) updateData.position = position;
    if (experience) updateData.experience = Number(experience);

    const job = await Job.findOneAndUpdate(
      { _id: req.params.id, created_by: req.id }, // only owner can update
      updateData,
      { new: true, runValidators: true }
    ).populate("company");

    if (!job) {
      return res.status(404).json({ message: "Job not found", success: false });
    }

    res.status(200).json({ message: "Job updated successfully", success: true, job });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", success: false });
  }
};