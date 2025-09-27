const User = require('../models/User');


const createUser = async (obj) =>{
    const newUser = await User.create(obj)
    return newUser
}

module.exports = {
    createUser
}