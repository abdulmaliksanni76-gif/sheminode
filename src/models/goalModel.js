const mongoose = require('mongoose')

const goalSchema = mongoose.Schema({
    title:{
        type: String,
        required: true
    },
    desc: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ['pending', 'completed'],
        default: 'pending'
    }
},{
    timestamps: true
})

module.exports = mongoose.model('Goal', goalSchema)