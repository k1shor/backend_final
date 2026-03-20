const crypto = require('crypto');
function generateObjectId() { return crypto.randomBytes(12).toString('hex'); }
module.exports = { generateObjectId };
