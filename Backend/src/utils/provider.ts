import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import UserModel from '../models/user';

export const connectPassport = () => {
    passport.use(
        new GoogleStrategy(
            {
                clientID: process.env.GOOGLE_CLIENT_ID || "ClientId",
                clientSecret: process.env.GOOGLE_CLIENT_SECRET || "ClientSecret",
                callbackURL: process.env.GOOGLE_CALLBACK_URL || "ClientCallback", // Use env variable here
            },
            async (accessToken:any, refreshToken:any, profile:any, done:any) => {
                try {
                    const user = await UserModel.findOne({ email:profile.emails[0].value});


                    if (user) {
                        return done(null, user);
                    } else {
                        
                        const newUser = await UserModel.create({
                            name: profile.displayName,
                            email: profile.emails[0].value,
                            avatar: profile.photos[0].value,
                            authProvider: profile.provider,
                            googleId: profile.id,
                        });
                        console.log("new User",newUser);
                        return done(null, newUser);
                    }
                } catch (error) {
                    return done(error, null);
                }
            }
        )
    );
};