import nodemailer from "nodemailer";

export const emailService = async (email,otp) => {
    const transport = nodemailer.createTransport({
        service:"gmail",
        auth:{
            user:"maxkamovnodirbek70@gmail.com",
            pass: "ygdw lwcu vpgt ejsv"
        }
    });
    await transport.sendMail({
        from:"maxkamovnodirbek70@gmail.com",
        to:email,
        subject:"Library email verify",
        html:`<b style="color:orange;"> OTP: ${otp}, ushbu password 2 daqiqaga amal qiladi !</b>`
    })
}
