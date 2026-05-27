const users = {
  admin: {
    // Username: "093211943",
    // Password: "123456789",
    // OTP: "123456",
    en: { Username: "093211909", Password: "12345678", OTP: "123456" },
    km: { Username: "093211909", Password: "12345678", OTP: "123456" }

  },
  farmer: {
    en: { Username: "0968276604", Password: "123456789", OTP: "123456" },
    km: { Username: "0968276604", Password: "123456789", OTP: "123456" }
  }
};

// safe access
// const role = userRole;
// if (!users[role]) {
//   throw new Error("Unknown role: " + role);
// }
// // user?.admin can use that because it 
// output.Username = users[role].Username;
// output.Password = users[role].Password;
// output.OTP = users[role].OTP;
// // console.log('users[role]', users[role]);

const role = userRole;
const language = lang;

const user = users?.[role]?.[language];

if (!user) {
  throw new Error(`Invalid role (${role}) or language (${language})`);
}

Object.assign(output, user);





\



