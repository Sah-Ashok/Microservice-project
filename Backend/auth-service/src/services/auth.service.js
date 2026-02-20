const db = require("../config/db");

const loginUser = (email,password) => {
  const sql = `SELECT id,name,email,status
   FROM accounts
   WHERE email = ? AND phone = ?`;

   return new Promise((resolve,reject) =>{
    db.query(sql
      , [email,password],
      (err,results) =>{
        if(err){
          return reject (err);
        }
        resolve(results[0]);
      }
    )
   })
}

module.exports={loginUser};