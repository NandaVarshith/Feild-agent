const express = require('express');
const fileUpload = require('express-fileupload');
const axios = require('axios');
const FormData = require('form-data');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(fileUpload());

app.post('/predict', async (req, res) => {
    if (!req.files || !req.files.image) return res.status(400).send('No file uploaded.');

    try {
        const image = req.files.image;
        const formData = new FormData();
        formData.append('image', image.data, image.name);

        const response = await axios.post('http://localhost:5050/predict', formData, {
            headers: formData.getHeaders()
        });

        res.json(response.data);
    } catch (err) {
        res.status(500).send(err.toString());
    }
});

app.listen(3001, () => console.log('Backend running on http://localhost:3001'));
