import Teacher from "../models/Teacher.js";


export const createTeacher = async (req, res) => {
  try {
    const {firstName, lastName,email, username , password ,phoneNumber} = req.body;
    const newTeacher = new Teacher({firstName, lastName,email, username , password ,phoneNumber});
    await newTeacher.save();
    res.status(201).json(newTeacher);
  } catch (error) {
    res.status(400).json({ error });
  }
}; 

export const fetchTeacher = async (req, res) => {
  try {
    const { username, password } = req.body;
    const teacher = await Teacher.findOne({ username, password });
    if (!teacher) return res.status(400).json({ message: "Teacher not found" });
    return res.status(200).json(teacher);
  } catch (error) {
    res.status(200).json(error);
  }
}; 
