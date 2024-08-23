import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addEnrollment } from "../../actions/enrollment";
import * as XLSX from 'xlsx';

export default function Modal({ onCourseAdded }) {
  const teacherId = useSelector((state) => state.teacher.id);
  const dispatch = useDispatch();
  const [courseData, setCourseData] = useState({
    courseName: "",
    courseCode: "",
    credits: "",
    studentsFile: null,
    studentsData: [],
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCourseData({ ...courseData, [name]: value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setCourseData({ ...courseData, studentsFile: file });

    if (file) {
      const reader = new FileReader();

      reader.onload = (event) => {
        const binaryStr = event.target.result;
        const workbook = XLSX.read(binaryStr, { type: "binary" });
        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];
        const data = XLSX.utils.sheet_to_json(sheet);

        const formattedData = data.map((row) => ({
          id: row["id"],
          firstName: row["firstName"],
          lastName: row["lastName"],
          dateOfBirth: row["dateOfBirth"],
          gender: row["gender"],
          phoneNumber: row["phoneNumber"],
          address: row["address"],
          email: row["email"],
        }));

        setCourseData((prevData) => ({
          ...prevData,
          studentsData: formattedData,
        }));
      };

      reader.readAsBinaryString(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const requestPayload = {
      course: {
        courseName: courseData.courseName,
        courseCode: courseData.courseCode,
        credits: parseInt(courseData.credits),
        teacherId,
      },
      students: courseData.studentsData,
    };

    dispatch(addEnrollment(requestPayload)).then(() => {
      console.log("Course added successfully");
      onCourseAdded(); // Trigger re-fetch of courses after adding
    });

    document.getElementById("my_modal_1").close();
  };

  return (
    <div>
      <button
        className="btn"
        onClick={() => document.getElementById("my_modal_1").showModal()}
      >
        Add Course
      </button>
      <dialog id="my_modal_1" className="modal">
        <div className="modal-box">
          <h3 className="font-bold text-lg">Add Course</h3>
          <form method="dialog" onSubmit={handleSubmit}>
            <div className="py-2">
              <input
                type="text"
                name="courseName"
                placeholder="Course Name"
                className="input input-bordered w-full"
                value={courseData.courseName}
                onChange={handleChange}
              />
            </div>
            <div className="py-2">
              <input
                type="text"
                name="courseCode"
                placeholder="Course Code"
                className="input input-bordered w-full"
                value={courseData.courseCode}
                onChange={handleChange}
              />
            </div>
            <div className="py-2">
              <input
                type="number"
                name="credits"
                placeholder="Credits"
                className="input input-bordered w-full"
                value={courseData.credits}
                onChange={handleChange}
              />
            </div>
            <div className="py-2">
              <input
                type="file"
                accept=".xlsx, .xls"
                onChange={handleFileChange}
                className="file-input w-full"
              />
              <p className="text-sm text-gray-500 mt-1">
                Please upload an Excel file.
              </p>
            </div>
            <div className="modal-action">
              <button type="submit" className="btn">
                Add
              </button>
              <button
                type="button"
                className="btn"
                onClick={() => document.getElementById("my_modal_1").close()}
              >
                Close
              </button>
            </div>
          </form>
        </div>
      </dialog>
    </div>
  );
}
