const Goal = require('../models/goalModel')

const getGoals = async(req,res) => {
    const goals = await Goal.find()
    res.status(200).json(goals)
}

const setGoal = async(req,res) => {
    if (!req.body.title && !req.body.desc) {
        res.status(400)
        throw new Error('Please fill all fields')
    }

    const goal = await Goal.create({
        title: req.body.title,
        desc: req.body.desc
    })
    res.status(200).json(goal)
}

const updateGoal = async(req, res) => {
   const goal = await Goal.findById(req.params.id)

   if (!goal) {
      res.status(400)
      throw new Error('Goal not found')
   }
   const updatedGoal = await Goal.findByIdAndUpdate(req.params.id, req.body, {new: true})
   res.status(200).json(updatedGoal)
}

const deleteGoal = async(req,res)=> {
   const goal = await Goal.findById(req.params.id)

   if (!goal) {
    res.status(400)
    throw new Error('Goal not found')
   }
   await Goal.findByIdAndDelete(req.params.id)
   res.status(200).json('Goal deleted successfully')
}

module.exports = {
    getGoals, setGoal, updateGoal, deleteGoal
}