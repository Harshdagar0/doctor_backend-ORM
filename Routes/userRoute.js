import { Router } from "express";
import { userAuth } from "../middelware/Auth.js";
import {
  userRegister,
  userLogin,
  updateProfile,
  bookAppointment,
  cancelledAppointment,
  allBookedAppointment,
} from "../Controllers/userControllers.js";

const userRouter = Router();

// User Schema

/**
 * @swagger
 * components:
 *   schemas:
 *     User:
 *       type: object
 *       required:
 *         - name
 *         - email
 *         - password
 *       properties:
 *         id:
 *           type: integer
 *           description: Auto-generated ID of the user
 *         name:
 *           type: string
 *           description: Name of the user
 *         email:
 *           type: string
 *           description: Email of the user
 *         password:
 *           type: string
 *           description: password for user
 *         image:
 *           type: string
 *           description: Image of user
 *         address:
 *           type: object
 *           description: User's address
 *         gender:
 *           type: string
 *           description: User's address
 *         dob:
 *           type: string
 *           description: User's address
 *         phone:
 *           type: string
 *           description: User's phone number
 *       example:
 *         id: 67f0b443db330b2524153a3b
 *         name: Harsh
 *         email: harsh@gmail.com
 *         password: sdjasdjashd2342
 *         image: urlOfIMage
 *         address: "123 Street, City"
 *         gender: "Male"
 *         dob: "20/12/2003"
 *         phone_no: "9876543210"
 */

// register doc
/**
 * @swagger
 * /user/register:
 *   post:
 *     summary: Register a new user
 *     description: This endpoint allows a user to register by providing their name, email, and password.
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 description: The name of the user.
 *                 example: John Doe
 *               email:
 *                 type: string
 *                 description: The email address of the user.
 *                 example: johndoe@example.com
 *               password:
 *                 type: string
 *                 description: The password for the user.
 *                 example: password123
 *     responses:
 *       201:
 *         description: User successfully created
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: user created successfully
 *                 token:
 *                   type: string
 *                   example: eyJhbGciOiJIUzI1NiJ9.YWRtaW5AZG9kLmNvbQ.e1znKPz5HDIGFfz3jM3B24O6OfkdrHhsO7RLv791laM
 *                   description: The JWT token for the created user.
 *       400:
 *         description: Bad request (either missing fields or email already exists)
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: Error at backend ! check later
 *                 error:
 *                   type: object
 */
userRouter.post("/register", userRegister);

/**
 * @swagger
 * /user:
 *   post:
 *     summary: Login for user
 *     description: This endpoint allows user to login
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *                 description: Email of user
 *                 example: example@gmail.com
 *               password:
 *                 type: string
 *                 description: Password of user
 *     responses:
 *       200:
 *         description: User login successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Login successfully
 *       400:
 *         description: Bad request
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *       500:
 *         description: Internal Server Error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: Internal Server Error
 */

userRouter.post("/", userLogin);
/**
 * @swagger
 * /user:
 *   put:
 *     summary: Update user profile
 *     description: This endpoint allows user to update profile
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 description: Name of user
 *                 example: Harsh Dagar
 *               phone:
 *                 type: string
 *                 description: Phone No of user
 *                 example: 00000000
 *               gender:
 *                 type: string
 *                 description: Gender of user
 *                 example: Male
 *               dob:
 *                 type: string
 *                 description: Date of birth of user
 *                 example: 2003-12-10
 *               address:
 *                 type: string
 *                 description: Address of user
 *                 exmaple: New Delhi
 *     responses:
 *       200:
 *         description: Update user successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Update user successfully
 *       400:
 *         description: Bad Request
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: Not update!! Please try again
 *       500:
 *         description: Internal Server Error!!
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: Internal Server Error
 *            
 */

userRouter.put("/", userAuth, updateProfile);

/**
 * @swagger
 * /user/appointment:
 *   post:
 *     summary: User Can book a Appointment
 *     description: This endpoint allows user to book appointment
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               docId:
 *                 type: integer
 *                 description: Id of doctor
 *                 example: Harsh Dagar
 *               sloteDate:
 *                 type: Date
 *                 description: Date of appointment
 *                 example: 2003-12-12
 *               sloteTime:
 *                 type: string
 *                 description: Time of appointment
 *                 example: 10:00:00
 *               amount:
 *                 type: Integer
 *                 description: Amount need to user pay to doctor
 *                 example: 400
 *     responses:
 *       200:
 *         description: Appointment Book Successfully 
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Appointment Book Successfully 
 *                 newAppointment:
 *                   type: object
 *       400:
 *         description: Bad Request
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *       500:
 *         description: Internal Server Error!!
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: Internal Server Error
 *            
 */

userRouter.post("/appointment", userAuth, bookAppointment);
/**
 * @swagger
 * /user/appointment:
 *   patch:
 *     summary: User Can cancel a Appointment
 *     description: This endpoint allows user to cancel appointment
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               appId:
 *                 type: integer
 *                 description: Id of Appointment
 *                 example: 12
 *     responses:
 *       200:
 *         description: Appointment cancel Successfully 
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Appointment cancel Successfully 
 *       400:
 *         description: Bad Request
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *       404:
 *         description: Appointment not Found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *       403:
 *         description: Appointment not Access buy this user
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *       500:
 *         description: Internal Server Error!!
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: Internal Server Error
 *            
 */



userRouter.patch("/appointment", userAuth, cancelledAppointment);


/**
 * @swagger
 * /user/appointment:
 *   get:
 *     summary: User can get all booked appointment
 *     description: This endpoint allows user to access all booked appointment 
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Appointment get Successfully 
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 appointments:
 *                   type: object
 *       500:
 *         description: Internal Server Error!!
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: Internal Server Error
 *            
 */


userRouter.get("/appointment", userAuth, allBookedAppointment);
export default userRouter;
