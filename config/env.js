import {config} from 'dotenv'

config({path: `.env.${process.env.NODE_ENV || 'development'}.local`});

export const {
    Port, NODE_ENV, DB_URI, JWT_SECRET, JWT_EXPIRESIN, 
    Arcjet_Key, Arcjet_ENV, QSTASH_URL,QSTASH_TOKEN, SERVER_URL, EMAIL_PASSWORD
} = process.env;