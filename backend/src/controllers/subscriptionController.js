const { Subscription, Student } = require('../models');

exports.createSubscription = async (req, res) => {
  try {
    const { student_id, package_name, start_date, end_date, total_sessions } = req.body;
    
    const student = await Student.findById(student_id);
    if (!student) {
      return res.status(400).json({ error: 'Không tìm thấy học sinh' });
    }
    
    const subscription = new Subscription({
      student_id,
      package_name,
      start_date,
      end_date,
      total_sessions,
      used_sessions: 0
    });
    await subscription.save();
    res.status(201).json(subscription);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi tạo gói học' });
  }
};

exports.getSubscriptionById = async (req, res) => {
  try {
    const subscription = await Subscription.findById(req.params.id).populate('student_id');
    if (!subscription) {
      return res.status(404).json({ error: 'Không tìm thấy gói học' });
    }
    
    const remaining_sessions = subscription.total_sessions - subscription.used_sessions;
    res.json({ ...subscription.toObject(), remaining_sessions });
  } catch (error) {
    res.status(500).json({ error: 'Lỗi lấy thông tin gói học' });
  }
};

exports.useSession = async (req, res) => {
  try {
    const subscription = await Subscription.findById(req.params.id);
    if (!subscription) {
      return res.status(404).json({ error: 'Không tìm thấy gói học' });
    }
    
    if (subscription.used_sessions >= subscription.total_sessions) {
      return res.status(400).json({ error: 'Đã hết buổi học' });
    }
    
    subscription.used_sessions += 1;
    await subscription.save();
    
    const remaining_sessions = subscription.total_sessions - subscription.used_sessions;
    res.json({ ...subscription.toObject(), remaining_sessions });
  } catch (error) {
    res.status(500).json({ error: 'Lỗi sử dụng buổi học' });
  }
};

exports.getAllSubscriptions = async (req, res) => {
  try {
    const { student_id } = req.query;
    const filter = student_id ? { student_id } : {};
    const subscriptions = await Subscription.find(filter).populate('student_id');
    res.json(subscriptions.map(sub => ({
      ...sub.toObject(),
      remaining_sessions: sub.total_sessions - sub.used_sessions
    })));
  } catch (error) {
    res.status(500).json({ error: 'Lỗi lấy danh sách gói học' });
  }
};
