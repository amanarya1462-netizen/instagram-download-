const express = require('express');
const { execFile } = require('child_process');
const app = express();

app.get('/extract', (req, res) => {
  const targetUrl = req.query.url;
  if (!targetUrl) return res.status(400).json({ error: 'Missing url' });

  execFile('yt-dlp', ['--dump-json', '--no-playlist', targetUrl], (err, stdout) => {
    if (err) return res.status(500).json({ error: err.message });
    try {
      const info = JSON.parse(stdout);
      res.json({
        video_url: info.url,
        caption: info.description || info.title || ''
      });
    } catch (parseErr) {
      res.status(500).json({ error: 'Failed to parse video info' });
    }
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

