import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
async function main() {
  const teachers = await prisma.teacher.createMany({
    data: Array.from({ length: 10 }).map((_, index) => ({
      name: `Teacher ${index + 1}`,
      email: `teacher${index + 1}@gmail.com`,
      phone: `12345678${index}`,
      password: `password${index + 1}`,
      bio: `This is teacher ${index + 1}`,
      country: `Country ${index + 1}`,
    })),
  });

  const students = await prisma.student.createMany({
    data: Array.from({ length: 10 }).map((_, index) => ({
      name: `Student ${index + 1}`,
      email: `student${index + 1}@gmail.com`,
      phone: `12345678${index}`,
      password: `password${index + 1}`,
      completed_session: 0,
    })),
  });

  const course = await prisma.course.createMany({
    data: Array.from({ length: 10 }).map((_, index) => ({
      teacher_Id: index + 1,
      title: `Course ${index + 1}`,
      description: `Description for Course ${index + 1}`,
      level: `Level ${index + 1}`,
      price: (index + 1) * 100,
      duration_week: 8,
      total_session: 24,
      status: "ACTIVE",
    })),
  });
  const enroll = await prisma.enrollments.createMany({
    data: Array.from({ length: 10 }).map((_, index) => ({
      student_Id: index + 1,
      course_Id: (index % 10) + 1, // phân phối students vào các course
      payment_status: "PAID",
    })),
  });

  const schedule = await prisma.schedule.createMany({
    data: Array.from({ length: 20 }).map((_, index) => ({
      teacher_Id: (index % 10) + 1,
      date: new Date(2025, 7, (index % 28) + 1), // tháng 8/2025
      start_time: new Date(2025, 7, (index % 28) + 1, 9, 0, 0),
      end_time: new Date(2025, 7, (index % 28) + 1, 10, 0, 0),
    })),
  });

  const sessions = await prisma.sessions.createMany({
    data: Array.from({ length: 10 }).map((_, index) => ({
      course_id: (index % 10) + 1,
      schedule_id: (index % 20) + 1,
      date: new Date(2025, 7, (index % 28) + 1),
      start_time: new Date(2025, 7, (index % 28) + 1, 9, 0, 0),
      end_time: new Date(2025, 7, (index % 28) + 1, 10, 0, 0),
      zoom_link: `https://zoom.us/session${index + 1}`,
      status: "SCHEDULED",
    })),
  });

  const review = await prisma.review.createMany({
    data: Array.from({ length: 10 }).map((_, index) => ({
      student_Id: index + 1,
      teacher_Id: (index % 10) + 1,
      comment: `This is review ${index + 1}`,
      rating: parseFloat((Math.random() * 5).toFixed(1)), // random từ 0–5
    })),
  });
}
main()
  .then(() => {
    console.log("✅ Seed data success!");
  })
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
