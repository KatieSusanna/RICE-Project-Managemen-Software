import bcrypt from 'bcrypt';

export default async function saltAndHashPassword(password: string): Promise<string> {
   const saltRounds = 10;
   
   const hash = await bcrypt.hash(password, saltRounds);
   console.log("Hashed password:", hash);
   return hash;
}