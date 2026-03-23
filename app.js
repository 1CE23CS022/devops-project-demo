const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send('this is a devops project pagr!1 for CI/CD pipeline');

});
app.listen(3000, () => console.log('server is running at  PORT 3000'));