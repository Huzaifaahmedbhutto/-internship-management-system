const Internship = require("../models/Internship");

// @desc    Get all internships (with search, filter, pagination)
// @route   GET /api/internships
// @access  Private
const getInternships = async (req, res, next) => {
  try {
    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const limit = Math.min(parseInt(req.query.limit) || 5, 50);
    const skip = (page - 1) * limit;

    const { search, status, company, sortBy, order } = req.query;

    // Base filter - each user only sees their own records
    const filter = { user: req.user._id };

    // Search across studentName, company, role
    if (search && search.trim() !== "") {
      const regex = new RegExp(search.trim(), "i");
      filter.$or = [{ studentName: regex }, { company: regex }, { role: regex }];
    }

    // Filter by status
    if (status && status !== "All") {
      filter.status = status;
    }

    // Filter by company (exact/partial)
    if (company && company.trim() !== "") {
      filter.company = new RegExp(company.trim(), "i");
    }

    // Sorting
    const sortField = ["createdAt", "startDate", "studentName", "company", "status"].includes(
      sortBy
    )
      ? sortBy
      : "createdAt";
    const sortOrder = order === "asc" ? 1 : -1;

    const [internships, total] = await Promise.all([
      Internship.find(filter)
        .sort({ [sortField]: sortOrder })
        .skip(skip)
        .limit(limit),
      Internship.countDocuments(filter),
    ]);

    res.status(200).json({
      success: true,
      data: internships,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit) || 1,
        hasNextPage: page * limit < total,
        hasPrevPage: page > 1,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single internship
// @route   GET /api/internships/:id
// @access  Private
const getInternshipById = async (req, res, next) => {
  try {
    const internship = await Internship.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!internship) {
      return res
        .status(404)
        .json({ success: false, message: "Internship record not found" });
    }

    res.status(200).json({ success: true, data: internship });
  } catch (error) {
    next(error);
  }
};

// @desc    Create internship record
// @route   POST /api/internships
// @access  Private
const createInternship = async (req, res, next) => {
  try {
    const internship = await Internship.create({
      ...req.body,
      user: req.user._id,
    });

    res.status(201).json({
      success: true,
      message: "Internship record added successfully",
      data: internship,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update internship record
// @route   PUT /api/internships/:id
// @access  Private
const updateInternship = async (req, res, next) => {
  try {
    let internship = await Internship.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!internship) {
      return res
        .status(404)
        .json({ success: false, message: "Internship record not found" });
    }

    Object.assign(internship, req.body);
    await internship.save();

    res.status(200).json({
      success: true,
      message: "Internship record updated successfully",
      data: internship,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete internship record
// @route   DELETE /api/internships/:id
// @access  Private
const deleteInternship = async (req, res, next) => {
  try {
    const internship = await Internship.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!internship) {
      return res
        .status(404)
        .json({ success: false, message: "Internship record not found" });
    }

    res.status(200).json({
      success: true,
      message: "Internship record deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get dashboard stats
// @route   GET /api/internships/stats
// @access  Private
const getStats = async (req, res, next) => {
  try {
    const stats = await Internship.aggregate([
      { $match: { user: req.user._id } },
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]);

    const formatted = { Applied: 0, Ongoing: 0, Completed: 0, Rejected: 0 };
    stats.forEach((s) => {
      formatted[s._id] = s.count;
    });

    res.status(200).json({ success: true, data: formatted });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getInternships,
  getInternshipById,
  createInternship,
  updateInternship,
  deleteInternship,
  getStats,
};
