

export default function saltAndHashPassword(password: string) {
   const bycrypt = require ('bcrypt');
   const saltRounds = 10;

   bycrypt.hash(password, saltRounds, (err: string, hash: string) => {
        if (err) throw err;
        console.log(hash);
   })


  }