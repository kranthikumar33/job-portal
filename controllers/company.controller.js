import Company from "../models/company.model.js";
export const registerCompany = async (req, res) => {
  try {
    const  {companyName,description} = req.body;
    if(!companyName){
      return res.status(400).json({message:"Company name is required",
        success:false
      })
    }
    if(!description){
      return res.status(400).json({message:"Company description is required",
        success:false
      })
    }
    let company = await Company.findOne({name:companyName});
    if(company){
      return res.status(400).json({message:"Company already exists",
        success:false
      })
    }

    company = await Company.create({
      name:companyName,
      description,
      userId:req.id
    });
    return res.status(201).json({message:"Company registered successfully",
      success:true
    });
  } catch (error) {
    res.status(500).json({message:"Error occurred while registering company",
      success:false
    })
  }
}

export const getAllCompanies = async (req, res) => {
  try {
    const userId = req.id //logged in user id
    const companies = await Company.find({userId});
    if(!companies){
      return res.status(404).json({message:"No companies found",
        success:false
      })
    }
    return res.status(200).json({message:"Companies found",
      success:true,
      companies
    });

  }
    catch (error) { 
      res.status(500).json({message:"Error occurred while fetching companies",
        success:false
      })
    }
  }

export const getCompanyById = async (req, res) => {
  try {
    const companyId = req.params.id;
    const company = await Company.findById(companyId);
    if(!company){
      return res.status(404).json({message:"Company not found",
        success:false
      })
    }
    return res.status(200).json({message:"Company found",
      success:true,
      company
    });
  } catch (error) {
    res.status(500).json({message:"Error occurred while fetching company",
      success:false
    })
  }
}

export const updateCompany = async (req,res)=>{
  try{
    const {name,description,website,location} =req.body;
    const file = req.file;
    //cloudinary
    const updateData = {name,description,website,location};

    // only update if this company belongs to the logged-in recruiter
    const company = await Company.findOneAndUpdate(
      { _id: req.params.id, userId: req.id },
      updateData,
      { new: true }
    );
    if(!company){
      return res.status(404).json({message:"Company not found",
        success:false
      })
    }
    return res.status(200).json({message:"Company updated successfully",
      success:true,
      company
    });
  } catch (error) {
    res.status(500).json({message:"Error occurred while updating company",
      success:false
    })
  }
}

