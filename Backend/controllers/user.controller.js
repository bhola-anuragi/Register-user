import User from "../models/user.models.js";

const Register = async(req,res) => {
    try {
        // console.log('body',req.body)
        const {fullname,email,password} = req.body
        const user = await User.findOne({email})
        if(user) {
            return res.status(400).json({message:'User already exist'})
        }
        const createdUser = new User({
            fullname:fullname,
            email:email,
            password:password
        })
        await createdUser.save()
        res.status(201).json({
            message:'User created successfully',
            user:{
                _id:createdUser._id,
                email:createdUser.email,
                fullname:createdUser.fullname
            }
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({message:'Internal server error'})
    }
}

export default Register