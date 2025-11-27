const { Class, ClassRegistration, Student } = require('../models');

const parseTime = (timeStr) => {
  const [hours, minutes] = timeStr.split(':').map(Number);
  return hours * 60 + minutes;
};

const isTimeOverlap = (slot1, slot2) => {
  const [start1, end1] = slot1.split('-').map(parseTime);
  const [start2, end2] = slot2.split('-').map(parseTime);
  return start1 < end2 && start2 < end1;
};

exports.createClass = async (req, res) => {
  try {
    const { name, subject, day_of_week, time_slot, teacher_name, max_students } = req.body;
    const newClass = new Class({ name, subject, day_of_week, time_slot, teacher_name, max_students });
    await newClass.save();
    res.status(201).json(newClass);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi tạo lớp học' });
  }
};

exports.getClasses = async (req, res) => {
  try {
    const { day } = req.query;
    const filter = day ? { day_of_week: day.toLowerCase() } : {};
    const classes = await Class.find(filter);
    
    const classesWithEnrollment = await Promise.all(classes.map(async (cls) => {
      const enrollmentCount = await ClassRegistration.countDocuments({ class_id: cls._id });
      return { ...cls.toObject(), current_students: enrollmentCount };
    }));
    
    res.json(classesWithEnrollment);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi lấy danh sách lớp' });
  }
};

exports.getClassById = async (req, res) => {
  try {
    const cls = await Class.findById(req.params.id);
    if (!cls) {
      return res.status(404).json({ error: 'Không tìm thấy lớp học' });
    }
    const enrollmentCount = await ClassRegistration.countDocuments({ class_id: cls._id });
    res.json({ ...cls.toObject(), current_students: enrollmentCount });
  } catch (error) {
    res.status(500).json({ error: 'Lỗi lấy thông tin lớp' });
  }
};

exports.registerStudent = async (req, res) => {
  try {
    const { class_id } = req.params;
    const { student_id } = req.body;
    
    const targetClass = await Class.findById(class_id);
    if (!targetClass) {
      return res.status(404).json({ error: 'Không tìm thấy lớp học' });
    }
    
    const student = await Student.findById(student_id);
    if (!student) {
      return res.status(404).json({ error: 'Không tìm thấy học sinh' });
    }
    
    const currentEnrollment = await ClassRegistration.countDocuments({ class_id });
    if (currentEnrollment >= targetClass.max_students) {
      return res.status(400).json({ error: 'Lớp đã đầy' });
    }
    
    const studentRegistrations = await ClassRegistration.find({ student_id }).populate('class_id');
    const conflictClass = studentRegistrations.find(reg => {
      if (!reg.class_id) return false;
      const sameDay = reg.class_id.day_of_week === targetClass.day_of_week;
      const timeOverlap = isTimeOverlap(reg.class_id.time_slot, targetClass.time_slot);
      return sameDay && timeOverlap;
    });
    
    if (conflictClass) {
      return res.status(400).json({ 
        error: `Trùng lịch với lớp "${conflictClass.class_id.name}" (${conflictClass.class_id.time_slot})`
      });
    }
    
    const registration = new ClassRegistration({ class_id, student_id });
    await registration.save();
    res.status(201).json(registration);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ error: 'Học sinh đã đăng ký lớp này rồi' });
    }
    res.status(500).json({ error: 'Lỗi đăng ký lớp' });
  }
};

exports.getClassStudents = async (req, res) => {
  try {
    const registrations = await ClassRegistration.find({ class_id: req.params.class_id })
      .populate('student_id');
    const students = registrations.map(r => r.student_id);
    res.json(students);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi lấy danh sách học sinh' });
  }
};
