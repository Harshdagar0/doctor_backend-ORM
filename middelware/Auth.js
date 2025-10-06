import jwt from 'jsonwebtoken';
import env from 'dotenv';
import db from '../db.js';

env.config();


const userAuth = async (req, res, next) => {
    try {
        const auth = req.headers['authorization'] || req.headers['Authorization'];
        if (!auth)
            return res.status(401).json({ success: false, messsage: 'Invalid token!! Please login again' });

        const token = auth.split(' ')[1];

        try {

            const email = jwt.verify(token, process.env.JWT_KEY);
            console.log(email);

            const checkUser = await db.models.User.findOne({
                where: { email }
            });

            if (!checkUser)
                return res.status(400).json({ success: false, message: `User not exit from ${email}` });
            
            req.userEmail = email;
            req.userId = await checkUser.id;

            next();

        } catch (error) {
            console.log(error);
            res.status(400).json({ success: false, message: 'Invalid Token! Please login again', error });

        }


    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: 'Error at backend ! check later', error });
    }
}


const doctorAuth = async (req, res, next) => {
    try {
        const auth = req.headers['authorization'] || req.headers['Authorization'];
        if (!auth)
            return res.status(401).json({ success: false, messsage: 'Invalid token!! Please login again' });

        const token = auth.split(' ')[1];

        try {

            const email = jwt.verify(token, process.env.JWT_KEY);
            console.log(email);

            const checkDoctor = await db.models.Doctor.findOne({
                where: { email }
            });

            if (!checkDoctor)
                return res.status(400).json({ success: false, message: `Doctor not exit from ${email}` });

            req.doctorEmail = email;
            req.docId = checkDoctor.id;
            

            next();

        } catch (error) {
            console.log(error);
            res.status(400).json({ success: false, message: 'Invalid Token! Please login again', error });

        }


    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: 'Error at backend ! check later', error });
    }
}
const adminAuth = async (req, res, next) => {
    try {
        const auth = req.headers['authorization'] || req.headers['Authorization'];
        if (!auth)
            return res.status(401).json({ success: false, messsage: 'Invalid token!! Please login again' });

        const token = auth.split(' ')[1];

        try {

            const email = jwt.verify(token, process.env.JWT_KEY);
            console.log(email);

            

            if (email !== process.env.ADMIN_EMAIL )
                return res.status(400).json({ success: false, message: `Admin not exit from ${email}` });

            req.adminEmail = email;            

            next();
        } catch (error) {
            console.log(error);
            res.status(400).json({ success: false, message: 'Invalid Token! Please login again', error });

        }


    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: 'Error at backend ! check later', error });
    }
}







export {userAuth , doctorAuth ,adminAuth};