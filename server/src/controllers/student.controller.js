import Student from '../models/Student.js';

export const getStudents = async (req, res, next) => {
  try {
    const { className } = req.query;
    const q = { teacher: req.user.id };
    if (className) q.className = className;
    const students = await Student.find(q).sort({ rollNumber: 1 });
    res.json(students);
  } catch (err) {
    next(err);
  }
};
