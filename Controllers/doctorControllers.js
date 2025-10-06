import db from "../db.js";
import jwt from "jsonwebtoken"


const allDoctor = async (req, res) => {
  try {
    const allDoctors = await db.models.Doctor.findAll({
      attributes:{exclude:['date','createdAt','updatedAt','password','slote_booked']}
    });

    res.status(200).json({success:true,allDoctors});

  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: "Error at backend ! check later", error, });
  }
};

const doctorRegister = async (req, res) => {
    try {
        const { name, email, image, speciality, degree, password, experience, about, available, fees, line1, line2 } = req.body;
        if (!email || !name || !image || !speciality || !degree || !experience || !about || !fees || !line1 || !password) {
            return res.status(400).json({ success: false, message: 'All fields are required except line2' });
        }

        const checkDoctor = await db.models.Doctor.findOne({
            where: { email }
        });
        if (checkDoctor)
            return res.status(400).json({ success: false, message: `Already have a account from ${email}` });


        const newDoctor = await db.models.Doctor.create({
            name, email, image, name, email, image, speciality, degree, password, experience, about, fees, line1, line2
        });
        console.log(newDoctor);

        const token = jwt.sign(email, process.env.JWT_KEY);

        res.status(201).json({ success: true, message: 'Account created successfully', token });


    } catch (error) {
        console.log(error);
        return res.status(500).json({ success: false, message: 'Server error' });

    }
}


const doctorLogin = async (req, res) => {
    try {
        const { email, password } = await req.body;

        if (!email || !password)
            return res.status(400).json({ success: false, message: 'All fields are required' });

        const checkUser = await db.models.Doctor.findOne({
            where: { email }
        });

        if (!checkUser)
            return res.status(400).json({ success: false, message: `Doctor not found from this ${email}` });

        if (checkUser.password !== password)
            return res.status(400).json({ success: false, message: 'Incorrect password' });

        const token = jwt.sign(email, process.env.JWT_KEY);

        return res.status(200).json({ success: true, message: 'Login successfully', token });


    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: 'Server Error 500', error });

    }
};


const toggleDoctorAvailablity = async (req, res) => {
    try {
        const email = req.doctorEmail;

        const doctor = await db.models.Doctor.findOne({
            where: { email }
        });


        if (doctor.available == true) {
            console.log(doctor.available);
            doctor.available = false;
            doctor.save();
            return res.status(200).json({ success: true, message: 'Doctor availablity set to unavailable', doctor });
        }

        doctor.available = true;
        doctor.save();
        console.log(doctor.available);
        return res.status(200).json({ success: true, message: 'Doctor availablity set to available', doctor });


    } catch (error) {
        console.log(error);
        return res.status(500).json({ success: false, message: 'Server error' });


    }

}

const allAppointmentForDoctor = async (req, res) => {

    try {
        const docId = req.docId;
        console.log(docId)

        const appointments = await db.models.Appointment.findAll({
            where:{docId},
            include:[{
                model:db.models.User,
                attributes:['name','image','phone','gender'],
                required:false

            }]
        });
        if(appointments.length == 0)
            return res.status(204).json({success:false,message:'There are no Appointment right Now! Please Look after some time.'});

        return res.status(200).json({success:true,message:'getting data successfully',appointments});

        

    } catch (error) {
        console.log(error);
        return res.status(500).json({ success: false, message: 'Server error' });

    }

}



export { doctorRegister, allDoctor, doctorLogin, toggleDoctorAvailablity ,allAppointmentForDoctor };