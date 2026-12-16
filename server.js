const express= require('express');
const app= express();
const port=3000;
app.use(express.json());
app.get('/',(req, res)=> {
    res.send('Welcome to Wabiskills 9th Round! Looking Forward To See You!');
});
app.post('/register', (req, res)=> {
    const {fullName, email, course}= req.body;

    console.log('FullName:', fullName);
    console.log('Email:', email);
    console.log('Course:', course);

    res.send('Registration Complete!');
});
app.listen(port, ()=> {
    console.log(`Server is running on port ${port}`);
});
