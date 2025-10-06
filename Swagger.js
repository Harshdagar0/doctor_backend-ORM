import swaggerJSDoc from "swagger-jsdoc";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Doctor Appointment API",
      version: "1.0.0",
      description: "",
    },
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT", // Optional but recommended
        },
      },
    },
    // security: [
    //   {
    //     bearerAuth: [], // 🔹 Ye batata hai ki default sab API ke liye token lagega
    //   },
    // ],
  },
  apis: ["./routes/*.js", "./models/*.js"], // Paths to your API route and model files
};

const swaggerOptions = swaggerJSDoc(options);

export default swaggerOptions;
