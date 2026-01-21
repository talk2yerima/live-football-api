const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());

// Dummy matches
const matches = [
  {
    id: 1,
    title: "Manchester United vs Liverpool",
    time: "Live Now",
    streamUrl: "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8"
  },
  {
    id: 2,
    title: "Real Madrid vs Barcelona",
    time: "Live Now",
    streamUrl: "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8"
  },
  {
    id: 3,
    title: "Chelsea vs Arsenal",
    time: "Live Now",
    streamUrl: "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8"
  }
];

// GET /matches endpoint
app.get('/matches', (req, res) => {
  res.json(matches);
});

// Start server
app.listen(PORT, () => {
  console.log(`API running at http://localhost:${PORT}`);
});
