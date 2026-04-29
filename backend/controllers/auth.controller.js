import userService from '../services/auth.service.js';

export const register = async (req, res) => {
  try {
    const user = await userService.register(req.body);
    res.status(201).json({
      message: 'User registered successfully',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    // 🔴 DUPLICATE USER
    if (
      error.message === "User already exists" ||
      error.message === "Doctor already exists"
    ) {
      return res.status(409).json({
        message: error.message,
      });
    }

    // 🔴 VALIDATION ERRORS
    if (
      error.message.includes("email") ||
      error.message.includes("Password")
    ) {
      return res.status(400).json({
        message: error.message,
      });
    }

    // 🔴 FALLBACK
    return res.status(500).json({
      message: "Internal server error",
    });
  
  }
};

export const login = async (req, res) => {
  try {
    const { user, token } = await userService.login(req.body);
    res.status(200).json({
      message: 'Login successful',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        photo: user.photo,
      },
      token,
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
