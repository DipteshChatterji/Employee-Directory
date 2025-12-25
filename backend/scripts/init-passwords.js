const bcrypt = require('bcryptjs');

async function hashPasswords() {
  const adminHash = await bcrypt.hash('admin123', 10);
  const employeeHash = await bcrypt.hash('employee123', 10);
  
  console.log('Password hashes generated:');
  console.log('admin123:', adminHash);
  console.log('employee123:', employeeHash);
  
  return { adminHash, employeeHash };
}

hashPasswords().catch(console.error);

