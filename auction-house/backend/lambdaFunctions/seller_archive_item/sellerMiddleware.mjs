import jwt from 'jsonwebtoken';
import middy from '@middy/core';

const sellerAuthMiddleware = () => ({
    before: async (handler) => {
        const { event } = handler;
        // Check for an Authorization header
        // const token = event.headers?.Authorization;
        const token =  event.headers.Authorization
        const words = token.split(" ");
        console.log(words)

        const jwtToken = words[1]
        console.log("DSADSADAD")
        console.log(jwtToken)

        try {
            const decodedValue = jwt.verify(jwtToken, process.env.SECRET_KEY);

            // sign in
            // email, password
            // jwt.sign({email: "sapande@wpi.edu"}, secret) => eryeygcjhxcjygebchbajdas
            
            if (decodedValue.email) {
                console.log("Authenticated Successfully")
                handler.event.userEmail = decodedValue.email
            } else {
                handler.response = {
                    statusCode: 401,
                    body: JSON.stringify({
                        message: "You are not authenticated",
                        success: false
                    }),
                };
            }
        }
        catch {
            handler.response = {
                statusCode: 401,
                body: JSON.stringify({
                    message: "Login unsuccessful, wrong id/ password",
                    success: false
                }),
            };
        }

    }
});

export default sellerAuthMiddleware;
