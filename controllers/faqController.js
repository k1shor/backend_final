const Faq = require('../models/faqModel');

exports.createFaq = async (req, res) => {
  try {
    const faq = await Faq.create(req.body);
    res.status(201).json({ success: true, data: faq, message: 'FAQ created successfully' });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

exports.getAllFaqs = async (req, res) => {
  try {
    const faqs = await Faq.findAll({ order: [['order', 'ASC'], ['createdAt', 'DESC']] });
    const grouped = faqs.reduce((acc, curr) => {
      const faq = curr.toJSON();
      let section = acc.find((s) => s.sectionTitle === faq.section);
      if (!section) { section = { sectionTitle: faq.section, categories: [] }; acc.push(section); }
      let category = section.categories.find((c) => c.name === faq.category);
      if (!category) { category = { name: faq.category, faqs: [] }; section.categories.push(category); }
      category.faqs.push(faq);
      return acc;
    }, []);
    res.status(200).json({ success: true, data: grouped });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateFaq = async (req, res) => {
  try {
    const faq = await Faq.findByPk(req.params.id);
    if (!faq) return res.status(404).json({ success: false, message: 'FAQ not found' });
    await faq.update(req.body);
    res.status(200).json({ success: true, data: faq, message: 'FAQ updated' });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

exports.deleteFaq = async (req, res) => {
  try {
    const faq = await Faq.findByPk(req.params.id);
    if (!faq) return res.status(404).json({ success: false, message: 'FAQ not found' });
    await faq.destroy();
    res.status(200).json({ success: true, message: 'FAQ deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
