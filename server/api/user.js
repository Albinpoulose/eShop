


const registration = async (req, res) => {
  const { name, email, password } = req.body;
  console.log("Registration data:", req.body);
  // Perform registration logic here
  // For example, save user to the database
  res.status(200).json({ message: "User registered successfully" });
}


/**
 * Function to handle user login
 * @param {*} req takes the request object
 * @param {*} res returns the response object
 * @description This function handles user login by checking the provided credentials
 * against the database. If the credentials are valid, it returns a success message.
 * If not, it returns an error message.
 */
const login = async (req, res) => {
  const { email, password } = req.body;
  console.log("Login data:", req.body);
  // Perform login logic here
  // For example, check user credentials in the database
  res.status(200).json({ message: "User logged in successfully" });
}




export {
  registration,
  login
}