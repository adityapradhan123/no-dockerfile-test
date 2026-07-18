const express = require('express');
const app = express();
app.get('/', (req, res) => res.send('Deployed without a Dockerfile - auto-generated!'));
app.listen(3000, () => console.log('running'));