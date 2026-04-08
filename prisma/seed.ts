import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Trạng thái cơ sở dữ liệu (PostgreSQL):');
  
  // Script hiện tại chỉ kiểm tra Admin User do dữ liệu gốc (mock files) đã bị xóa
  // sau khi migrate thành công lên Render PostgreSQL.
  
  const admin = await prisma.user.findUnique({ where: { username: 'admin' } });
  if (!admin) {
    console.log('  → Tạo mới Admin User');
    await prisma.user.create({
      data: {
        username: 'admin',
        password: bcrypt.hashSync('admin123', 10),
        name: 'Admin NKG',
        role: 'admin'
      }
    });
  } else {
    console.log('  → Dữ liệu Database đã tồn tại trên Render PostgreSQL! ✅');
  }
}

main()
  .catch((e) => {
    console.error('❌ Lỗi Seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
