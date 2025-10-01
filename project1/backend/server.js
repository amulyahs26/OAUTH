const express = require('express');
const session = require('express-session');
const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
require('dotenv').config();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extented: true}));

app.use(
    session({
        secret: 'mysecretkey',
        resave: false,
        saveUninitialized: false,
        cookie: { secure: false}
    })
);

app.use(passport.initialize());
app.use(passport.session());

passport.serializeUser((user, done) => {
    done(null, user);
});

passport.deserializeUser((user, done) => {
    done(null, user);
});

passport.use(
    new GoogleStrategy(
        {
            clientID: "1028833884177-kiq17m67mqhl4edultkg4c52obvsaqqq.apps.googleusercontent.com",
            clientSecret: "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",
            callbackURL: "http://localhost:5000/auth/google/callback"
        },
        (accessToken, refreshToken, profile, done) => {
            console.log('Google profile:', profile);
            return done(null, profile);
        }
    )
);
//google Oauth login
app.get(
    '/auth/google',
    passport.authenticate('google', { scope: ['profile', 'email']})
);

//google Oauth callback
app.get(
    '/auth/google/callback',
    passport.authenticate('google', { failureRedirect: '/'}),
    (req, res) => {
        res.redirect('/dashboard');
    }
);

app.get('/dashboard', (req, res) => {
    if (!req.isAuthenticated()) {
            return res.redirect('/');
        }
        res.send(`Hello ${req.user.displayName}, Welcome to your dashborad!`);
         
});

app.get('/logout', (req, res) => {
    req.logout(() => {
        req.session.destroy(err => {
            res.redirect('/');
        });
    });
});

app.get('/', (req, res) => {
    res.send('<a href="/auth/google">Login with Google </a>');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

// const express = require('express');
// const session = require('express-session');
// const passport = require('passport');
// const GoogleStrategy = require('passport-google-oauth20').Strategy;
// require('dotenv').config();

// const app = express();

// //=========Middleware=========
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// //Session middleware (must be before passport.session)
// app.use(
//     session({
//         secret: 'mysecretkey',      //change to a strong secret in production
//         resave: false,
//         saveUninitialized: false,
//         cookie: { secure: false }    //true if using HTTPS
//     })
// );

// //Initialize passport
// app.use(passport.initialize());
// app.use(passport.session());

// //---------Passport Config------------
// passport.serializeUser((user, done) => {
//     done(null, user);
// });

// passport.deserializeUser((user, done) => {
//     done(null, user);
// });

// //-------------Google OAuth Strategy------------
// passport.use(
//     new GoogleStrategy(
//         {
//             clientID: "1028833884177-kiq17m67mqhl4edultkg4c52obvsaqqq.apps.googleusercontent.com",
//             clientSecret: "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",
//             callbackURL: 'http://localhost:5000/auth/google/callback'
//         },
//         (accessToken, refreshToken, profile, done) => {
//             //Here you can save profile info to DB
//             console.log("Google profile:",profile);
//             return done(null, profile);
//         }
//     )
// );

// //1. Start Google OAuth login
// app.get(
//     '/auth/google',
//     passport.authenticate('google', { scope: ['profile', 'email']})
// );

// //2.Google OAuth callback
// app.get(
//     '/auth/google/callback',
//     passport.authenticate('google', {failureRedirect: '/'}),
//     (req, res) => {
//         //Login successful
//         res.redirect('/dashboard');
//     }
// );

// //3. Dashboard route (protected)
// app.get('/dashboard', (req, res) => {
//     if(!req.isAuthenticated()){
//         return res.redirect('/');
//     }
//     res.send(`Hello ${req.user.displayName}, Welcome to your dashboard`);
// });

// //4.Logout
// app.get('/logout', (req, res) => {
//     req.logout(() => {
//         req.session.destroy(err => {
//             res.redirect('/');
//         });
//     });
// });

// //5. Home route
// app.get('/', (req, res) => {
//     res.send('<a href="/auth/google">Login with Google</a>');
// });

// //========Start Server======
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));