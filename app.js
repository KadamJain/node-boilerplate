const express = require('express');
const app = express();
const router = require('./src/routes/index.routes');
const connectDB = require('./config/connection');
const fileUpload = require('express-fileupload');
const port = process.env.PORT;
const cors = require('cors');
// require('./src/models/schemas/index.schemas');

app.set('trust proxy', true);

app.use(express.json({ limit: '20mb' }));
app.use(express.urlencoded({ limit: '20mb' }));
app.use(
  fileUpload({
    limits: { fileSize: 5 * 1024 * 1024 },
  })
);

app.use(cors());

app.get('/', (_, res) => {
  res.send('Hello World!');
});

app.get('/health-check', (_, res) => {
  res.send('Server is running...');
});

app.use('/api/v1', router);

app.listen(port, async () => {
  await connectDB();

  console.log(`Example app listening on port ${port}`);
});
