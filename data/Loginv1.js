const users = {
  admin: {
    Username: "093211943",
    Password: "123456789",
    OTP: "123456"
  },
  farmer: {
    Username: "093211943",
    Password: "123456789",
    OTP: "123456"
  }
};

// safe access
const role = userRole;
if (!users[role]) {
  throw new Error("Unknown role: " + role);
}
// user?.admin can use that because it 
output.Username = users[role].Username;
output.Password = users[role].Password;
output.OTP = users[role].OTP;
// console.log('users[role]', users[role]);



