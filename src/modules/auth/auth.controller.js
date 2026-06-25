class AuthController {
    static async register(req,res){
        return res.status(200).json({message:"auth/register"})
    }
    static async login(req,res){
        return res.status(200).json({message:"auth/login"})
    }
    static async refresh(req,res){
        return res.status(200).json({message:"auth/refresh"})
    }
    static async logout(req,res){
        return res.status(200).json({message:"auth/logout"})
    }
}

export default AuthController