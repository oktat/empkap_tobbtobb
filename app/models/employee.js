import sequelize from '../database/database.js'
import { DataTypes } from 'sequelize'
import Rank from './rank.js'
import Project from './project.js'

const Employee = sequelize.define('employee', {
  name: { type: DataTypes.STRING }
})

Employee.belongsTo(Rank)
Rank.hasMany(Employee)

Employee.belongsToMany(Project, { through: 'employee_project' })
Project.belongsToMany(Employee, { through: 'employee_project' })

export default Employee
