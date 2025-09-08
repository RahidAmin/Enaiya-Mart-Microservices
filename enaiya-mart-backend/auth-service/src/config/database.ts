import mongoose from "mongoose";

//enaiya-mart
//RGJrPwu3X5BCtfdX

const connectDb = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URL as string);
        console.log("Mongoose Connected successfully..")
    } catch (error) {
        console.log("errors to connect database: ", error);
    }

}

export default connectDb;


