const express = require('express');
const axios = require('axios');
const app = express();

app.get('/health', (req, res) => {
    res.status(200).json({ status: 'OK', message: 'Server is running perfectly' });
});

app.get('/extract', async (req, res) => {
    const targetUrl = req.query.url;
    if (!targetUrl) return res.status(400).json({ error: 'Missing url' });

    const rapidApiHost = 'instagram-download-instagram-videos-stories1.p.rapidapi.com';
    const rapidApiKey = process.env.RAPIDAPI_KEY;

    try {
        const response = await axios.get(`https://${rapidApiHost}/fetchUrl`, {
            params: { url: targetUrl },
            headers: {
                'X-RapidAPI-Host': rapidApiHost,
                'X-RapidAPI-Key': rapidApiKey
            }
        });

        const data = response.data;
        if (data.ok && data.type === 'video') {
            res.json({
                video_url: data.dl,
                caption: data.caption || ''
            });
        } else {
            res.status(500).json({ error: 'Failed to extract video' });
        }
    } catch (error) {
        console.log('Error details:', error.response ? error.response.data : error.message);
        res.status(500).json({ error: error.message });
    }
});

const PORT = process.env.PORT || 10000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

