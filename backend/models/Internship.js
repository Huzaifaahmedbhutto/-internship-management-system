const mongoose = require("mongoose");

const internshipSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    studentName: {
      type: String,
      required: [true, "Student name is required"],
      trim: true,
      minlength: [2, "Student name must be at least 2 characters"],
      maxlength: [60, "Student name cannot exceed 60 characters"],
    },
    company: {
      type: String,
      required: [true, "Company name is required"],
      trim: true,
      maxlength: [100, "Company name cannot exceed 100 characters"],
    },
    role: {
      type: String,
      required: [true, "Internship role is required"],
      trim: true,
      maxlength: [100, "Role cannot exceed 100 characters"],
    },
    status: {
      type: String,
      required: true,
      enum: ["Applied", "Ongoing", "Completed", "Rejected"],
      default: "Applied",
    },
    startDate: {
      type: Date,
      required: [true, "Start date is required"],
    },
    endDate: {
      type: Date,
      validate: {
        validator: function (value) {
          if (!value) return true;
          return value >= this.startDate;
        },
        message: "End date cannot be earlier than start date",
      },
    },
    stipend: {
      type: Number,
      min: [0, "Stipend cannot be negative"],
      default: 0,
    },
    location: {
      type: String,
      trim: true,
      maxlength: [100, "Location cannot exceed 100 characters"],
      default: "Remote",
    },
    supervisor: {
      type: String,
      trim: true,
      maxlength: [80, "Supervisor name cannot exceed 80 characters"],
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [500, "Notes cannot exceed 500 characters"],
    },
  },
  { timestamps: true }
);

internshipSchema.index({ studentName: "text", company: "text", role: "text" });

module.exports = mongoose.model("Internship", internshipSchema);
