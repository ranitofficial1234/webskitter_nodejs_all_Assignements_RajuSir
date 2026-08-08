const Category = require('../models/Category');

class CategoryController {
  async list(req, res) {
    const categories = await Category.aggregate([
      { $match: { parent: null } },
      {
        $lookup: {
          from: 'categories',
          localField: '_id',
          foreignField: 'parent',
          as: 'subcategories'
        }
      },
      { $sort: { name: 1 } }
    ]);

    res.render('categories/list', { categories });
  }

  showAddForm(req, res) {
    res.render('categories/form', { categoryData: null, error: null });
  }

  async create(req, res) {
    try {
      const { name } = req.body;
      await Category.create({ name, parent: null });
      res.redirect('/categories');
    } catch (err) {
      res.render('categories/form', { categoryData: req.body, error: 'Could not create category.' });
    }
  }

  async showEditForm(req, res) {
    const categoryData = await Category.findById(req.params.id);
    res.render('categories/form', { categoryData, error: null });
  }

  async update(req, res) {
    await Category.findByIdAndUpdate(req.params.id, { name: req.body.name });
    res.redirect('/categories');
  }

  async delete(req, res) {
    await Category.deleteMany({ parent: req.params.id });
    await Category.findByIdAndDelete(req.params.id);
    res.redirect('/categories');
  }
}

module.exports = new CategoryController();
