import nodemailer from 'nodemailer'
import { EMAIL_PASSWORD } from './env.js';

export const accountEmailer = 'muzammilhassan20012@gmail.com'

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: accountEmailer,
        pass: EMAIL_PASSWORD
    }
})

export default transporter;