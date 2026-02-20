const db = require("../config/db");

const createAccount = (data)=>{
  const sql = `
  INSERT INTO accounts (name,country,email, profession,phone) values (?,?,?,?,?)`;

  return new Promise((resolve,reject) =>{
    db.query(
      sql,
      [
      data.name,
      data.country,
      data.email,
      data.profession,
      data.phone
      ],
      (err,result)=>{
        if(err){
          return reject(err);
        }
        resolve(result.insertId);
        
      }
    )
  })
}


const getMyAccount = async(userId) =>{
  const [rows] = await db.query(
    "SELECT id, name, email, phone, country, profession, balance , status , created_at FROM accounts WHERE id = ?",
    [userId]
  );
  if(!rows.length){
    throw new Error("Account not found");
  }
  const account = rows[0];
  return account;
}


const getAllAccounts = async () => {
  const [rows] = await db.query(
    `
    SELECT
      id,
      name,
      email,
      country,
      profession,
      balance,
      status
    FROM accounts
    ORDER BY created_at DESC
    `
  );

  return rows;
};

module.exports = { getAllAccounts };

module.exports = {
  createAccount, 
  getMyAccount, 
  getAllAccounts
}