const { Student, Parent } = require('../models');

exports.createStudent = async (req, res) => {
  try {
    const { name, dob, gender, current_grade, parent_id } = req.body;
    
    const parent = await Parent.findById(parent_id);
    if (!parent) {
      return res.status(400).json({ error: 'Không tìm thấy phụ huynh' });
    }
    
    const student = new Student({ name, dob, gender, current_grade, parent_id });
    await student.save();
    res.status(201).json(student);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi tạo học sinh' });
  }
};

exports.getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id).populate('parent_id');
    if (!student) {
      return res.status(404).json({ error: 'Không tìm thấy học sinh' });
    }
    res.json(student);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi lấy thông tin học sinh' });
  }
};

exports.getAllStudents = async (req, res) => {
  try {
    const students = await Student.find().populate('parent_id');
    res.json(students);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi lấy danh sách học sinh' });
  }
};
