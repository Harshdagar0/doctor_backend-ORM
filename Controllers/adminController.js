import db from "../db.js";
import jwt from "jsonwebtoken"


const adminLogin = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password)
            return res.status(403).json({ success: false, message: 'All field are required' });

        if (email !== process.env.ADMIN_EMAIL)
            return res.status(403).json({ success: false, message: 'Wrong email' });

        if (password !== process.env.ADMIN_PASSWORD)
            return res.status(403).json({ success: false, message: 'Wrong password' });

        const token = jwt.sign(email, process.env.JWT_KEY);

        return res.status(200).json({ success: true, message: 'Login successfully', token });



    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: 'Server Error 500', error });

    }

}


const allAppointmentForAdmin = async (req, res) => {
    try {
        
        const allAppointment = await db.models.Appointment.findAll({
            attributes: ['id', 'sloteDate','sloteTime', 'payment', 'docId', 'userId','cancelled','isCompleted'],
            include:[
                {
                    model:db.models.User,
                    attributes:['id','name','phone','email','image','gender'],
                    required:false
                },
                {
                    model:db.models.Doctor,
                    attributes:['id','name','email','image','speciality','available']
                }
            ]
        });
        

            return res.json({success:true,allAppointment});

    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: 'Server Error 500', error });
    }
}



export { adminLogin , allAppointmentForAdmin }