import app from './app.js';

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`API My Little Pet : http://localhost:${PORT}/api/animaux`);
});