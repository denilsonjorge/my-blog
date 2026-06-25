import Users from './user.service.js'
class UserController {
    static async createUser(req,res){
        return res.status(201).json({message:"/user"})
    }
}

export default UserController