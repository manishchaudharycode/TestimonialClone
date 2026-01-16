import jwt from 'jsonwebtoken'
import User from "../models/user.models"

const JWT_SECRET ="vhhvvjgkuhyu"
const signup = async(res, req) => {
    const name = req.body.name;
    const email = req.body.email;
    const password = req.body.password;

   const user = await User.create({
        email: email,
        name: name,
        password: password
    })

    res.json(user, {message:"you are logged in "})
}

const login = async (res, req) => {
    const email = req.body.email;
    const password = req.body.password;

    const user = await User.findOne({
        email: email,
        password: password
    })
    if (user) {
        const token = jwt.sign({
            id:user._id
        })
        res.json({

        })
    } else {
        res.status(403).json({message: "Invailed email"})
    }
}


