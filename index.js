const express = require("express")
const path = require("path")
const app = express()
const userModel = require("./models/user")

app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.use(express.static(path.join(__dirname, "public")))
app.set("view engine","ejs")

app.get("/", (req, res ) => {

    res.render("index")

}
)

app.post("/create",async (req, res ) => {
    const user= await userModel.create({
        name: req.body.Name, 
        age: req.body.age, 
        password: req.body.password,

    })
    res.redirect("/users")
    
}
)

app.get("/users",async(req, res) => {
    let users= await userModel.find()
    res.render("user", {users});
    
}
)
app.get("/edit/:name", async (req, res) => {
    const user = await userModel.findOne({
        name: req.params.name
    });

    res.render("edit", { user })});

app.get("/delete/:name",async(req, res) => {
    await userModel.findOneAndDelete({name : req.params.name})
    console.log(req.params.name)
    res.redirect("/users")
}
)
app.post("/update", async(req, res) => {
    let{name, email, password, image}= req.body
    await userModel.findOneAndUpdate(name , {name, email, password, image},{
        returnDocument: 'after'
    })
    console.log(req.body);
    res.redirect("/users")
    
}
)
app.get("/delete/",async(req, res) => {
    await userModel.findOneAndDelete()
    console.log(req.params.name)
    res.redirect("/users")
}
)
app.listen(3000)