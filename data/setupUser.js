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
console.log('userRole',userRole)
// const role = env && env.role ? env.role : "admin";
// console.log('env',env,'env.role',env.role,'role',role)
// Create a new object with all properties of users[role]
const obj = { ...users[role] };
console.log('obj', obj);

if (!users[role]) {
  throw new Error("Unknown role: " + role);
}
// user?.admin can use that because it 
output.Username = users[role].Username;
output.Password = users[role].Password;
output.OTP = users[role].OTP;
// console.log('users[role]', users[role]);


// const obj = Object.assign(output, users[role]);
// console.log('obj',obj)

