import { Sequelize } from "sequelize";
import db from "../db.js";
import jwt from "jsonwebtoken";
import bcrpyt from "bcrypt";

const userRegister = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are required" });
    }

    const user = await db.models.User.findOne({
      where: { email },
    });

    if (user) {
      return res
        .status(400)
        .json({
          success: false,
          message: `You have already account from ${email}`,
        });
    }
    const newUser = await db.models.User.create({
      name,
      email,
      password,
    });

    await newUser.save();
    console.log(process.env.JWT_KEY);
    const token = jwt.sign(email, process.env.JWT_KEY);
    res
      .status(201)
      .json({ success: true, message: "user created successfully", token });
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .json({
        success: false,
        message: "Error at backend ! check later",
        error,
      });
  }
};

const userLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res
        .status(400)
        .json({ success: false, message: "All fields are required" });

    const checkUser = await db.models.User.findOne({
      where: { email },
    });

    if (!checkUser)
      return res
        .status(400)
        .json({ success: false, message: `User not found from this ${email}` });

    if (checkUser.password !== password)
      return res
        .status(401)
        .json({
          success: false,
          message: "Incorrect password. Please try again.",
        });

    const token = await jwt.sign(email, process.env.JWT_KEY);
    res
      .status(200)
      .json({ success: true, message: "Login successfully", token });
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .json({
        success: false,
        message: "Error at backend ! check later",
        error,
      });
  }
};

const updateProfile = async (req, res) => {
  try {
    const email = await req.userEmail;
    const { name, phone, gender, dob, address } = await req.body;

    const [userupdate] = await db.models.User.update(
      {
        name,
        phone,
        gender,
        dob,
        address,
      },
      { where: { email } }
    );
    if (userupdate === 0)
      return res
        .status(401)
        .json({ success: false, message: "Not update!! Please try again" });

    res
      .status(200)
      .json({ success: true, message: "Update user successfully" });
    console.log(userupdate);
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .json({
        success: false,
        message: "Error at backend ! check later",
        error,
      });
  }
};

const bookAppointment = async (req, res) => {
  try {
    const { docId, sloteDate, sloteTime, amount } = req.body;
    const userId = req.userId;

    if (!docId || !sloteDate || !sloteTime || !amount || !userId)
      return res
        .status(400)
        .json({ success: false, message: "All field are required" });

    const [H, M, S] = sloteTime.split(":");
    const date = sloteDate + "T00:00:00.000Z";

    const checkSlotAvaibility = await db.models.Appointment.findAll({
      where: {
        docId,
        sloteDate: { [Sequelize.Op.eq]: date },
        sloteTime: { [Sequelize.Op.eq]: `${H}:${M}:${S}` },
      },
    });
    console.log(checkSlotAvaibility);
    if (checkSlotAvaibility.length !== 0)
      return res
        .status(400)
        .json({ success: false, message: "This slot is already booked" });

    const newAppointment = await db.models.Appointment.create({
      docId,
      userId,
      sloteDate,
      sloteTime,
      amount,
    });
    console.log("new", newAppointment);

    return res
      .status(201)
      .json({
        success: true,
        message: "Appointment book successfully",
        newAppointment,
      });
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .json({
        success: false,
        message: "Error at backend ! check later",
        error,
      });
  }
};

const allBookedAppointment = async (req, res) => {

  try {
    const userId = req.userId;

    const appointments = await db.models.Appointment.findAll({
      where: { userId },
      attributes:{exclude:['updatedAt','createdAt',]},
      include: [
        {
          model: db.models.Doctor,
          attributes:['id','name','email','image']
        }
      ]

    });
      res.status(200).json({success:true,appointments});



  } catch (error) {
    console.log(error);
    res
      .status(500)
      .json({
        success: false,
        message: "Error at backend ! check later",
        error,
      });


  }



}



const cancelledAppointment = async (req, res) => {
  try {
    const userId = req.userId;
    const { appId } = req.body;

    const checkApp = await db.models.Appointment.findByPk(appId);
    console.log(checkApp);
    if (checkApp == null)
      return res
        .status(404)
        .json({ success: false, message: "Appointment not found" });

    if (checkApp.userId !== userId)
      return res
        .status(403)
        .json({
          success: false,
          message:
            "You have not access to make changes in this appointment! Please login again",
        });
    if (checkApp.cancelled)
      return res
        .status(403)
        .json({
          success: false,
          message: "Your appointment was already cancelled",
        });

    checkApp.cancelled = true;
    checkApp.save();
    return res
      .status(200)
      .json({ success: true, message: "Appointement cancelled successfully" });
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .json({
        success: false,
        message: "Error at backend ! check later",
        error,
      });
  }
};

export {
  userRegister,
  userLogin,
  updateProfile,
  bookAppointment,
  cancelledAppointment,
  allBookedAppointment
};
