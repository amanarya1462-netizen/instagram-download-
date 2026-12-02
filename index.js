const express = require('express');
const app = express();

app.get('/extract', async (req, res) => {
    const targetUrl = req.query.url;
    if (!targetUrl) return res.status(400).json({ error: 'Missing url' });

    try {
        const response = await fetch('https://cobalt.api.pages.dev/api/json', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
            body: JSON.stringify({ url: targetUrl, vidQuality: '720' })
        });
        
        const data = await response.json();
        if (data.status === 'picker') {
            res.json({ video_url: data.picker[0].url, caption: '' });
        } else if (data.status === 'redirect') {
            res.json({ video_url: data.url, caption: '' });
        } else {
            res.status(500).json({ error: 'Extraction failed' });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

const PORT = process.env.PORT || 10000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

