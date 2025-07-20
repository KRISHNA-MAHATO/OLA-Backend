const express = require('express');
const captainController = require('../controllers/captain.controller');
const router = express.Router();
const {body} = require("express-validator");
const authMiddleware = require('../middlewares/auth.middleware');


router.post('/register',[
    body('email').isEmail().withMessage('Invalid Email'),
    body('fullname.firstname').isLength({min:3}).withMessage('first anme must be at least 3 characters long'),
    body('password').isLength({min:6}).withMessage('Password must be at least 6 characters long'),
    body('vehicle.color').isLength({min:3}).withMessage('color must be at 3 character'),
    body('vehicle.Plate').isLength({min:3}).withMessage('plate must be at 3 character'),
    body('vehicle.capacity').isInt({min:1}).withMessage('capacity must be at 1'),
    body('vehicle.vehicleType').isIn(['car','mototcycle','auto']).withMessage('Invalid vehicle type'),
],
captainController.registerCaptain

)

router.post('/login',[
    body('email').isEmail().withMessage('Invalid Email'),
    body('password').isLength({min: 6}).withMessage('password must be at 6 character')
],
captainController.loginCaptain
)

router.get('/profile', authMiddleware.authCaptain, captainController.getCaptainProfile);
router.get('/logout',authMiddleware.authCaptain, captainController.logoutCaptain);

module.exports = router;