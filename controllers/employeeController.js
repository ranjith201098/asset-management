const db = require('../models');
const Employee = db.Employee;

exports.list = async (req, res, next) => {
  try {
    const employees = await Employee.findAll();
    res.render('employees/index', { title: 'Employees', employees });
  } catch (err) {
    next(err);
  }
};

exports.showAddForm = (req,res,next) => {
    res.render('employees/form', { title:'Add Employee', employee:{} });
};

exports.add = async (req, res, next) => {
try {
  req.body.isActive = req.body.isActive === 'on' || req.body.isActive === 'true';
    await Employee.create(req.body);
res.redirect('/employees');
} catch (err) {
 next(err);
}
};

exports.showEditForm = async(req, res, next) => {
try {
  const employee = await Employee.findByPk(req.params.id);
    if (!employee) return res.status(404).send('Not Found');
 res.render('employees/form', { title: 'Edit Employee', employee });
} catch (err) { next(err); }
};

exports.edit = async (req, res, next) => {
  try {
    const employee = await Employee.findByPk(req.params.id);
    if (!employee) return res.status(404).send('Not Found');
    
    req.body.isActive = req.body.isActive === 'on' || req.body.isActive === 'true';
    
    await employee.update(req.body);
    res.redirect('/employees');
  } catch (err) {
    next(err);
  }
};
