const express = require('express');
const app = express();

app.use(express.json());

app.post('/auth/login', (req, res) => {
    const { email, password } = req.body;

    if (email === "delmiargueta@gmail.com" && password === "123456") {
        return res.json({ message: "Login correcto" });
    } else {
        return res.status(401).json({ message: "Error" });
    }
});

const PORT = 3000;
app.listen(PORT, () => console.log("Servidor corriendo"));
