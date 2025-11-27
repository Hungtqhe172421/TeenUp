const { Parent } = require('../models');

exports.createParent = async (req, res) => {
  try {
    const { name, phone, email } = req.body;
    const parent = new Parent({ name, phone, email });
    await parent.save();
    res.status(201).json(parent);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ error: 'Email đã tồn tại' });
    }
    res.status(500).json({ error: 'Lỗi tạo phụ huynh' });
  }
};

exports.getParentById = async (req, res) => {
  try {
    const parent = await Parent.findById(req.params.id);
    if (!parent) {
      return res.status(404).json({ error: 'Không tìm thấy phụ huynh' });
    }
    res.json(parent);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi lấy thông tin phụ huynh' });
  }
};

exports.getAllParents = async (req, res) => {
  try {
    const parents = await Parent.find();
    res.json(parents);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi lấy danh sách phụ huynh' });
  }
};
