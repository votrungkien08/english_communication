import bcrypt from "bcryptjs";
import path from "path";
import { pathToFileURL, fileURLToPath } from "url";

// ESM không có __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// import prisma dynamic đúng với ts-node/esm
const prisma = await import(
  pathToFileURL(path.resolve(__dirname, "../lib/prisma.ts")).href
).then((m) => m.default);

async function hashPasswords() {
  try {
    const students = await prisma.student.findMany();

    for (const student of students) {
      // Nếu password chưa hash (dài < 20 ký tự)
      if (student.password.length < 20) {
        const hashed = await bcrypt.hash(student.password, 10);
        await prisma.student.update({
          where: { id: student.id },
          data: { password: hashed },
        });
        console.log(`✅ Đã hash mật khẩu cho: ${student.email}`);
      } else {
        console.log(`ℹ️  Password đã hash rồi: ${student.email}`);
      }
    }

    console.log("🎉 Hoàn thành hash tất cả student!");
  } catch (err) {
    console.error("❌ Lỗi:", err);
  } finally {
    await prisma.$disconnect();
  }
}

hashPasswords();
