import Attendance from "../models/Attendance.js";
import Student from "../models/Student.js";
import Course from "../models/Course.js";

export const addOneAttendance = async (req, res) => {
  try {
    const { studentId, courseId, date, status } = req.body;

    // Validate the presence of studentId and courseId using the custom ID field
    const student = await Student.findOne({ id: studentId });
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    // Create a new attendance record
    const newAttendance = new Attendance({
      studentId: student.id, // Use the custom student ID
      courseId,
      date,
      status,
    });

    // Save the attendance record to the database
    await newAttendance.save();

    // Send a success response
    res.status(201).json({
      message: "Attendance added successfully",
      attendance: newAttendance,
    });
  } catch (error) {
    res.status(400).json({ message: "Failed to add attendance", error });
  }
};

export const addManyAttendances = async (req, res) => {
  try {
    const { attendances } = req.body;

    const attendancePromises = attendances.map(async (attendance) => {
      const { studentId, courseId, date, status } = attendance;

      // Validate the presence of studentId and courseId using the custom ID field
      const student = await Student.findOne({ id: studentId });
      if (!student) {
        throw new Error(`Student with ID ${studentId} not found`);
      }

      const course = await Course.findById(courseId);
      if (!course) {
        throw new Error(`Course with ID ${courseId} not found`);
      }

      // Create a new attendance record
      const newAttendance = new Attendance({
        studentId: student.id, // Use the custom student ID
        courseId,
        date,
        status,
      });

      // Save the attendance record to the database
      await newAttendance.save();
      return newAttendance;
    });

    const savedAttendances = await Promise.all(attendancePromises);

    // Send a success response
    res.status(201).json({
      attendances: savedAttendances,
    });
  } catch (error) {
    res
      .status(400)
      .json({ message: "Failed to add attendances", error: error.message });
  }
};

export const getAllAttendancesByCourseId = async (req, res) => {
  try {
    const { courseId } = req.body;

    const attendances = await Attendance.find({ courseId });
    res.status(200).json(attendances);
  } catch (error) {
    res.status(400).json(error);
  }
};

export const getAllAttendancesByCourseIdAndDate = async (req, res) => {
  try {
    const { courseId, date } = req.body;

    // Find all attendances for the given courseId and date
    const attendances = await Attendance.find({ courseId, date });

    if (attendances.length === 0) {
      const attendance = await Attendance.find({ courseId });
      const studentsList = await Promise.all(
        attendance.map(async (val) => {
          const student = await Student.findOne({ id: val.studentId }); // Use findOne to match the student by custom ID
          const name = `${student.firstName} ${student.lastName}`;
          return {
            name,
            id: student.id,
          };
        })
      );
      return res.status(200).json(studentsList);
    }

    // Manually map the attendance records to include student names
    const result = await Promise.all(
      attendances.map(async (attendance) => {
        const student = await Student.findOne({ id: attendance.studentId }); // Use findOne to match the student by custom ID
        return {
          _id: attendance._id,
          studentId: attendance.studentId,
          name: `${student.firstName} ${student.lastName}`,
          courseId: attendance.courseId,
          date: attendance.date,
          status: attendance.status,
        };
      })
    );

    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const putAttendances = async (req, res) => {
  try {
    const { attendances } = req.body;

    // Validate the input
    if (!attendances || !Array.isArray(attendances)) {
      return res
        .status(400)
        .json({ message: "A list of attendance records is required" });
    }

    // Process and update or create each attendance record
    const updatedRecords = await Promise.all(
      attendances.map(async (attendance) => {
        const { studentId, courseId, date, status } = attendance;

        // Validate each attendance record
        if (!studentId || !courseId || !date || status === undefined) {
          throw new Error(
            "Each attendance record must include studentId, courseId, date, and status"
          );
        }

        // Find the attendance record or create a new one if it doesn't exist
        let record = await Attendance.findOne({ studentId, courseId, date });

        if (!record) {
          // Create a new attendance record
          record = new Attendance({ studentId, courseId, date, status });
        } else {
          // Update the existing record's status
          record.status = status;
        }

        const updatedRecord = await record.save();

        // Fetch student details using the custom ID
        const student = await Student.findOne({ id: studentId });

        return {
          _id: updatedRecord._id,
          studentId: updatedRecord.studentId,
          name: `${student.firstName} ${student.lastName}`,
          courseId: updatedRecord.courseId,
          date: updatedRecord.date,
          status: updatedRecord.status,
        };
      })
    );

    res.status(200).json(updatedRecords);
  } catch (error) {
    console.error(error); // For debugging purposes
    res.status(400).json({ message: "An error occurred", error: error.message });
  }
};

