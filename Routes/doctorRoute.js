import { allAppointmentForDoctor, allDoctor, doctorLogin, doctorRegister, toggleDoctorAvailablity } from "../Controllers/doctorControllers.js";
import { Router } from "express";
import { doctorAuth } from "../middelware/Auth.js";


const doctorRoute = Router();
/**
 * @swagger
 * components:
 *   schemas:
 *     Doctor:
 *       type: object
 *       required:
 *         - name
 *         - email
 *         - password
 *         - image
 *         - speciality
 *       properties:
 *         id:
 *           type: integer
 *           description: Auto-generated ID of the user
 *         name:
 *           type: string
 *           description: Name 
 *         email:
 *           type: string
 *           description: Email 
 *         password:
 *           type: string
 *           description: password 
 *         image:
 *           type: string
 *           description: Image
 *         speciality:
 *           type: string
 *           description: speciality
 *         degree:
 *           type: string
 *           description: degree
 *         experience:
 *           type: string
 *           description: experience
 *         about:
 *           type: string
 *           description: about
 *         fees:
 *           type: integer
 *           description: fees
 *         line1:
 *           type: string
 *           description: address line1
 *         line2:
 *           type: string
 *           description: address line2
 *       example:
 *         id: 67f0b443db330b2524153a3b
 *         name: Harsh
 *         email: harsh@gmail.com
 *         password: sdjasdjashd2342
 *         image: urlOfIMage
 *         line1: "123 Street"
 *         line2: "City"
 *         fees: 400
 *         about: "string"
 *         degree: "MBBS"
 *         speciality: "Gernal"
 */




/**
 * @swagger
 * /doctor:
 *   get:
 *     summary: Get all doctor
 *     description: Gel all doctor for users to show
 *     tags: [Doctors]
 *     requestBody:
 *     responses:
 *       201:
 *         description: Get all doctor successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 allDoctors:
 *                   type: object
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


doctorRoute.get('/',allDoctor);


/**
 * @swagger
 * /doctor/register:
 *   post:
 *     summary: Register a new Doctor
 *     description: This endpoint allows a user to register by providing their name, email, and password.
 *     tags: [Doctors]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Doctor'
 *     responses:
 *       201:
 *         description: Doctor successfully created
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


doctorRoute.post('/register',doctorRegister);

/**
 * @swagger
 * /doctor:
 *   post:
 *     summary: Login for doctor
 *     description: This endpoint allows doctor to login
 *     tags: [Doctors]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *                 description: Email 
 *                 example: example@gmail.com
 *               password:
 *                 type: string
 *                 description: Password 
 *     responses:
 *       200:
 *         description: doctor login successfully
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

doctorRoute.post('/',doctorLogin);

/**
 * @swagger
 * /doctor:
 *   patch:
 *     summary:  Toggle Doctor Availablity
 *     description: Toggle Doctor Availablity
 *     tags: [Doctors]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Toggle Doctor Availablity Successfully 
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

doctorRoute.patch('/',doctorAuth,toggleDoctorAvailablity);

/**
 * @swagger
 * /doctor/appointment:
 *   get:
 *     summary:  Get all Appointment for doctor
 *     description: Get all Appointment for doctor
 *     tags: [Doctors]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Get all Appointment Successfully 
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
 *                 appointments:
 *                   type: object
 *       204:
 *         description: No appointment found for you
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

doctorRoute.get('/appointment',doctorAuth,allAppointmentForDoctor);



export default doctorRoute;