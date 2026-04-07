import express from "express"
import dotenv from "dotenv"
import connectDB from "./data/db.js"
import session from "express-session"
import authRoutes from "./routes/authRoutes.js"
import petRoutes from "./routes/petRoutes.js"

dotenv.config()

const app = express()

connectDB()

app.set("view engine", "ejs")
app.set("views", "./src/views")
app.use(express.urlencoded({extended: true}))
app.use(express.static("public"))

app.use(session({
    secret:process.env.SESSION_SECRET || 'fallback-secret',
    resave:false,
    saveUninitialized:false
}));

app.use((req,res,next)=>{
    res.locals.session = req.session;
    next();
});

app.get("/",(req,res)=>{
    if (req.session.user) {
        res.redirect("/pet");
    } else {
        res.redirect("/auth/login");
    }
});

app.use('/auth', authRoutes)
app.use('/pet', petRoutes)

const PORT = process.env.PORT || 3000

app.listen(PORT, () =>{
    console.log(`http://localhost:${PORT}`)
})