const express = require('express');
const cors = require('cors');
const { router: authRouter } = require('./auth');
const itemsRouter = require('./items');

const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' })); // raised limit in case base64 images are sent

/*app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});*/

app.use('/auth', authRouter);
app.use('/users', require('./profile'));
app.use('/items', require('./washNeeded'));
app.use('/items', require('./editItem'));
app.use('/items', require('./statsItems'));
app.use('/items', require('./searchItems'));
app.use('/items', itemsRouter);
app.use('/items', require('./wear-status'));

app.get('/', (req, res) => res.send('Atelier API is running'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));