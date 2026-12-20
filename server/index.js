const registerDjango = require('./django');
const path = require('node:path');
const express = require('express');
const registerContact = require('./contact');

const app = express();
// Render terminates HTTPS before forwarding requests to Express.
if (process.env.RENDER_EXTERNAL_HOSTNAME) app.set('trust proxy', 1);
registerContact(app);
registerDjango(app);
const build = path.resolve(__dirname, '../build');
app.use(express.static(build));
app.get('*', (req, res) => res.sendFile(path.join(build, 'index.html')));
app.listen(process.env.PORT || 3000);
