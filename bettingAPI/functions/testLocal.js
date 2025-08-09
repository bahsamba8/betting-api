const express = require('express');
const router = require('./betting'); 

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use('/.netlify/functions/betting', router);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
