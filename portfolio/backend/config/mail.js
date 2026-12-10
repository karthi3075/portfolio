const { Resend } = require("resend");

const resend = new Resend(process.env.email_api_key);

module.exports = resend;
