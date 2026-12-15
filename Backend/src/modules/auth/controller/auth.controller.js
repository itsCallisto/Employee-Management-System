const bcrypt = require('bcrypt');
const userModel = require("../../../model/user.model")
const secret = process.env.JWT_SECRET;
async function registerEmployee(req, res) {
    const { name, email, password } = req.body;

    const passwordHash = await bcrypt.hash(password, 12);
    if (typeof email !== 'string' || email.trim() === '') {
        return res.status(400).json({ message: 'Email is required.' });
    }

    if (typeof password !== 'string' || password.trim() === '') {
        return res.status(400).json({ message: 'Password is required.' });
    }

    const user = await userModel.create({ name, email, passwordHash, role });


    res.status(201).json({
        message: "Registered Successfully"
    })

}

async function loginEmployee(req, res) {
    const { email, password } = req.body;
    if (!email || !password) {
        return res(404).json({
            message: "Either Email or Password is missing"
        })
    }
    const user = await userModel.findOne({
        $in: ['name', 'email']
    }).select('+passwordHash')
    if (!user) {
        return res.status(401).json({
            message: "Unknown Email or Wrong Password"
        })
    }
    const passwordMatches = await bcrypt.compare(
        submittedPassword,
        user.passwordHash
    );

    if (!passwordMatches) {
        return res.status(401).json({ message: 'Invalid email or password.' });
    }
    if (!secret) {
        throw new Error('JWT_SECRET is not configured');
    }
    const token = jwt.sign(
        {
            sub: user._id.toString(),
            role: user.role,
        },
        secret,
        {
            algorithm: 'HS256',
            expiresIn: '1h',
        }
    );

    return res.status(200).json({
        message: "Logged In Successfully",
        userId: userModel._id
    });
}

async function createAdmin(req, res) {
    const { name, email, password } = req.body;
    const EmailAlreadyExists = await userModel.findOne({
        email
    })
    if (typeof email !== 'string' || email.trim() === '') {
        return res.status(400).json({ message: 'Email is required.' });
    }

    if (typeof password !== 'string' || password.trim() === '') {
        return res.status(400).json({ message: 'Password is required.' });
    }
    if (EmailAlreadyExists) {
        return res.status(401).json({
            message: "Email already exists"
        })
    }
    const passwordHash = await bcrypt.hash(password, 12);
    const user = await userModel.create({
        name,
        email,
        passwordHash,
        role: 'admin',
    });

    return res.status(201).json({
        message: "Registered successfully"
    })

}


module.exports = { registerEmployee, loginEmployee,createAdmin }