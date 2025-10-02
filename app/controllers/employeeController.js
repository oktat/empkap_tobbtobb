import Employee from '../models/employee.js'
import Rank from '../models/rank.js'

const EmployeeController = {
  async index(req, res) {

    try {
      const emps = await Employee.findAll({
        attributes: ['id', 'name'],
        include: {
          model: Rank,
          attributes: ['name']
        }
      })
      res.status(200)
      res.json({
        success: true,
        data: emps
      })
    } catch (error) {
      res.status(500)
      res.json({
        success: false,
        message: 'Hiba!',
        error: error
      })
    }

  },
  async store(req, res) {
    try {
      const emp = await Employee.create(req.body)
      res.status(201)
      res.json({
        success: true,
        data: emp
      })
    } catch (error) {
      res.status(500)
      res.json({
        success: false,
        message: 'Hiba!',
        error: error
      })
    }
  },
  async update(req, res) {
    try {
      const emp = await Employee.update(req.body, {
        where: {
          id: req.params.id
        }
      })
      res.status(200)
      res.json({        
        success: true,
        data: emp
      })
    } catch (error) {
      res.status(500)
      res.json({
        success: false,
        message: 'Hiba!',
        error: error
      })
    }
  },
  async destroy(req, res) {
    try {
      const emp = await Employee.destroy({
        where: {
          id: req.params.id
        }
      })
      res.status(200)
      res.json({
        success: true,
        data: emp
      })
    } catch (error) {
      res.status(500)
      res.json({
        success: false,
        message: 'Hiba!',
        error: error
      })
    }
  },
  async addProject(req, res) {
    try {
      const emp = await Employee.findByPk(req.params.empId)
      const result = await emp.addProject(req.params.projId)
      res.status(200)
      res.json({
        success: true,
        message: 'Projekt hozzárendelve a dolgozóhoz.',
        data: result
      })
    }
    catch (error) {
      res.status(500)
      res.json({
        success: false,
        message: 'Hiba!',
        error: error
      })
    }
  },
  async delProject(req, res) {
    try {
      const emp = await Employee.findByPk(req.params.empId)
      const result = await emp.removeProject(req.params.projId)
      res.status(200)
      res.json({
        success: true,
        message: 'Projekt eltávolítva a dolgozótól.',
        data: result
      })
    }
    catch (error) {
      res.status(500)
      res.json({
        success: false,
        message: 'Hiba!',
        error: error
      })
    }
  }

}

export default EmployeeController