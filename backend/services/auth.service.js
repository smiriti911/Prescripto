import User from '../models/UserSchema.js';
import Doctor from '../models/DoctorSchema.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const isValidEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

const isStrongPassword = (password) => {
  // Minimum 8 characters, at least one uppercase, one lowercase, one number
  const re = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
  return re.test(password);
};

const register = async ({ name, email, password, role, photo, gender }) => {
  // Email validation
  if (!isValidEmail(email)) throw new Error('Invalid email format');

  // Password validation
  if (!isStrongPassword(password))
    throw new Error(
      'Password must be at least 8 characters, include uppercase, lowercase, and a number'
    );

  // Check if user already exists

  if(role=='patient'){
       const existingUser = await User.findOne({ email });
  if (existingUser) throw new Error('User already exists');
  }else if(role=='doctor'){
      const existingUser = await Doctor.findOne({ email });
  if (existingUser) throw new Error('Doctor already exists');
  }
 

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Create new user
const user =
  role === 'patient'
    ? new User({ name, email, password: hashedPassword, role, photo, gender })
    : new Doctor({ name, email, password: hashedPassword, role, photo, gender });

  await user.save();
  
  return user;
};

const login = async ({ email, password, role }) => {
  if (!isValidEmail(email)) throw new Error('Invalid email format');

  let user; // declare outside
  if (role === 'patient') {
    user = await User.findOne({ email });
  } else if (role === 'doctor') {
    user = await Doctor.findOne({ email });
  } else {
    throw new Error('Role must be patient or doctor');
  }

  if (!user) throw new Error('Invalid email or password');

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) throw new Error('Invalid email or password');

  const token = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '1d' }
  );

  return { user, token };
};


export default { register, login };
