const express = require("express");
const { body, param } = require("express-validator");
const {
  getInternships,
  getInternshipById,
  createInternship,
  updateInternship,
  deleteInternship,
  getStats,
} = require("../controllers/internshipController");
const { protect } = require("../middleware/authMiddleware");
const validateRequest = require("../middleware/validateRequest");

const router = express.Router();

router.use(protect); // all routes below require login

const internshipValidationRules = [
  body("studentName")
    .trim()
    .notEmpty()
    .withMessage("Student name is required")
    .isLength({ min: 2, max: 60 })
    .withMessage("Student name must be between 2 and 60 characters"),
  body("company")
    .trim()
    .notEmpty()
    .withMessage("Company name is required")
    .isLength({ max: 100 })
    .withMessage("Company name is too long"),
  body("role")
    .trim()
    .notEmpty()
    .withMessage("Role is required")
    .isLength({ max: 100 })
    .withMessage("Role is too long"),
  body("status")
    .optional()
    .isIn(["Applied", "Ongoing", "Completed", "Rejected"])
    .withMessage("Invalid status value"),
  body("startDate")
    .notEmpty()
    .withMessage("Start date is required")
    .isISO8601()
    .withMessage("Start date must be a valid date"),
  body("endDate")
    .optional({ checkFalsy: true })
    .isISO8601()
    .withMessage("End date must be a valid date"),
  body("stipend")
    .optional({ checkFalsy: true })
    .isFloat({ min: 0 })
    .withMessage("Stipend must be a positive number"),
  body("location")
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage("Location is too long"),
  body("supervisor")
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ max: 80 })
    .withMessage("Supervisor name is too long"),
  body("notes")
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ max: 500 })
    .withMessage("Notes cannot exceed 500 characters"),
];

router.get("/stats", getStats);
router.get("/", getInternships);
router.get("/:id", param("id").isMongoId().withMessage("Invalid internship ID"), validateRequest, getInternshipById);
router.post("/", internshipValidationRules, validateRequest, createInternship);
router.put(
  "/:id",
  [param("id").isMongoId().withMessage("Invalid internship ID"), ...internshipValidationRules],
  validateRequest,
  updateInternship
);
router.delete("/:id", param("id").isMongoId().withMessage("Invalid internship ID"), validateRequest, deleteInternship);

module.exports = router;
