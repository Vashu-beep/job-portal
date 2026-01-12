module.exports = {
    secret: process.env.JWT_SECRET || 'fallback_secret_key',
    expireTime: process.env.JWT_EXPIRE || '7d'
};