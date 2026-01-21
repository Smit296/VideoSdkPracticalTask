const jwt = require('jsonwebtoken');

const API_KEY = '8d11dd9f-40ba-4ce4-ad48-433ccf39f690';
const SECRET_KEY = 'a4a9ff77f1ab74251d6a74c3918efff5f1b49e409ab6c771285c06fc9b47a6ab';

const options = {
    expiresIn: '24h',
    algorithm: 'HS256',
};

const payload = {
    apikey: API_KEY,
    permissions: ['allow_join', 'allow_mod'],
};

const token = jwt.sign(payload, SECRET_KEY, options);
