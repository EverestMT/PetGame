import User from "../models/user.js"
import Pet from "../models/pet.js"

export const loginForm = async (req, res) => {
    res.render("auth/login")
}

export const login = async (req, res) => {
    const user = await User.findOne({username:req.body.username, password: req.body.password});

    if (!user) {
        return res.redirect('/auth/login');
    }

    req.session.user = {
        id: user._id,
        username: user.username,
    };

    res.redirect('/pet');
}

export const registerForm = (req, res) => {
    res.render('auth/register');
}

export const register = async (req, res) => {
    const existingUser = await User.findOne({ username: req.body.username });
    if (existingUser) {
        return res.send("Użytkownik już istnieje. <a href='/auth/register'>Spróbuj ponownie</a>");
    }

    const user = await User.create({
        username: req.body.username,
        password: req.body.password,
    });

    // tworzenie defaultowego zwierzaka
    await Pet.create({
        name: `${req.body.username}'s Pet`,
        owner: user._id
    });

    res.redirect('/auth/login');
}