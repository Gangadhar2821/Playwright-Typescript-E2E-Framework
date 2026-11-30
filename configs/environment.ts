import dotenv from 'dotenv';
import path from 'path';

dotenv.config({
    path: path.resolve(process.cwd(), '.env'),
});

export const environment = {

    UI_BASE_URL: process.env.UI_BASE_URL!,
    LOGIN_EMAILID: process.env.LOGIN_EMAILID!,
    LOGIN_PASSWORD: process.env.LOGIN_PASSWORD!,

     API_BASE_URL: process.env.API_BASE_URL!

};