const { Op } = require('sequelize');
function validTokenWhere(token) {
  return {
    token,
    createdAt: { [Op.gte]: new Date(Date.now() - 24 * 60 * 60 * 1000) },
  };
}
module.exports = { validTokenWhere };
