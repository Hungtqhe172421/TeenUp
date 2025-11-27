const mongoose = require('mongoose');
require('dotenv').config();

const { Parent, Student, Class, Subscription } = require('./models');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/lms_mini';

const seedData = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Đã kết nối MongoDB');

    await Promise.all([
      Parent.deleteMany({}),
      Student.deleteMany({}),
      Class.deleteMany({}),
      Subscription.deleteMany({})
    ]);
    console.log('Đã xóa dữ liệu cũ');

    const parents = await Parent.insertMany([
      { name: 'Nguyễn Văn An', phone: '0901234567', email: 'nguyen.an@email.com' },
      { name: 'Trần Thị Bình', phone: '0912345678', email: 'tran.binh@email.com' }
    ]);
    console.log('Đã tạo 2 phụ huynh');

    const students = await Student.insertMany([
      { name: 'Nguyễn Minh Anh', dob: new Date('2015-03-15'), gender: 'female', current_grade: 3, parent_id: parents[0]._id },
      { name: 'Nguyễn Đức Bảo', dob: new Date('2012-07-22'), gender: 'male', current_grade: 6, parent_id: parents[0]._id },
      { name: 'Trần Hoàng Cường', dob: new Date('2014-11-08'), gender: 'male', current_grade: 4, parent_id: parents[1]._id }
    ]);
    console.log('Đã tạo 3 học sinh');

    await Class.insertMany([
      { name: 'Toán Nâng Cao', subject: 'Toán', day_of_week: 'monday', time_slot: '08:00-10:00', teacher_name: 'Cô Hương', max_students: 20 },
      { name: 'Tiếng Anh Cơ Bản', subject: 'Tiếng Anh', day_of_week: 'monday', time_slot: '08:00-10:00', teacher_name: 'Thầy John', max_students: 15 },
      { name: 'Tiếng Anh Giao Tiếp', subject: 'Tiếng Anh', day_of_week: 'tuesday', time_slot: '14:00-16:00', teacher_name: 'Thầy David', max_students: 15 },
      { name: 'Khoa Học', subject: 'Khoa học', day_of_week: 'tuesday', time_slot: '15:00-17:00', teacher_name: 'Cô Lan', max_students: 25 },
      { name: 'Lập Trình Scratch', subject: 'Tin học', day_of_week: 'thursday', time_slot: '15:00-17:00', teacher_name: 'Thầy Minh', max_students: 12 },
      { name: 'Vẽ Sáng Tạo', subject: 'Mỹ thuật', day_of_week: 'friday', time_slot: '10:00-12:00', teacher_name: 'Cô Mai', max_students: 18 },
      { name: 'Toán Cơ Bản', subject: 'Toán', day_of_week: 'saturday', time_slot: '08:00-10:00', teacher_name: 'Thầy Hùng', max_students: 20 }
    ]);
    console.log('Đã tạo 7 lớp học');

    const startDate = new Date();
    const endDate = new Date();
    endDate.setMonth(endDate.getMonth() + 3);

    await Subscription.insertMany([
      { student_id: students[0]._id, package_name: 'Gói 3 tháng Toán', start_date: startDate, end_date: endDate, total_sessions: 24, used_sessions: 5 },
      { student_id: students[1]._id, package_name: 'Gói 6 tháng Full', start_date: startDate, end_date: new Date(endDate.setMonth(endDate.getMonth() + 3)), total_sessions: 48, used_sessions: 12 }
    ]);
    console.log('Đã tạo 2 gói học');

    console.log('\n=== Seed thành công ===');

    process.exit(0);
  } catch (error) {
    console.error('Lỗi seed:', error);
    process.exit(1);
  }
};

seedData();
