import app from './src/app.js';

const PORT = process.env.PORT || 5000;

// Start a local/server-hosted process normally, but let Vercel import the app.
if (process.env.VERCEL !== '1') {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

export default app;
