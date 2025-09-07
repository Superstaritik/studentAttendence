import Attendance from '../models/Attendance.js';
import Student from '../models/Student.js';

export const submitAttendance = async (req, res, next) => {
  try {
    const { date, className, records } = req.body; // records: [{studentId, status}]
    if (!date || !className || !Array.isArray(records)) {
      return res.status(400).json({ error: 'Invalid payload' });
    }
    // Normalize records
    const norm = records.map(r => ({
      student: r.studentId,
      status: r.status === 'Present' ? 'Present' : 'Absent'
    }));
    const doc = await Attendance.findOneAndUpdate(
      { date, className, teacher: req.user.id },
      { date, className, teacher: req.user.id, records: norm },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
    res.json({ ok: true, attendance: doc });
  } catch (err) {
    next(err);
  }
};

export const getSummary = async (req, res, next) => {
  try {
    const { className } = req.query;
    const match = { teacher: req.user.id };
    if (className) match.className = className;

    // Aggregate percentage present per student overall
    const pipeline = [
      { $match: match },
      { $unwind: '$records' },
      { $group: {
          _id: '$records.student',
          total: { $sum: 1 },
          present: { $sum: { $cond: [{ $eq: ['$records.status', 'Present'] }, 1, 0] } }
      }},
      { $lookup: { from: 'students', localField: '_id', foreignField: '_id', as: 'student' } },
      { $unwind: '$student' },
      { $project: {
          _id: 0,
          studentId: '$_id',
          name: '$student.name',
          rollNumber: '$student.rollNumber',
          className: '$student.className',
          presentPercent: { $multiply: [{ $divide: ['$present', '$total'] }, 100] }
      }},
      { $sort: { rollNumber: 1 } }
    ];

    const perStudent = await Attendance.aggregate(pipeline);

    // Class-wise summary
    const classPipeline = [
      { $match: match },
      { $unwind: '$records' },
      { $group: {
          _id: '$className',
          total: { $sum: 1 },
          present: { $sum: { $cond: [{ $eq: ['$records.status', 'Present'] }, 1, 0] } }
      }},
      { $project: {
          className: '$_id',
          _id: 0,
          presentPercent: { $multiply: [{ $divide: ['$present', '$total'] }, 100] }
      }},
      { $sort: { className: 1 } }
    ];

    const classSummary = await Attendance.aggregate(classPipeline);

    res.json({ perStudent, classSummary });
  } catch (err) {
    next(err);
  }
};
