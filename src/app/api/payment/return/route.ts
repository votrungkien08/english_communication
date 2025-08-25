import type { NextApiRequest, NextApiResponse } from "next";
import { PrismaClient } from "@prisma/client";
import crypto from "crypto";
import qs from "qs";

const prisma = new PrismaClient();

function sortObject(obj: any) {
  const sorted: any = {};
  const keys = Object.keys(obj).sort();
  keys.forEach((key) => (sorted[key] = obj[key]));
  return sorted;
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const vnp_Params = { ...req.query };
  const secureHash = vnp_Params["vnp_SecureHash"];
  delete vnp_Params["vnp_SecureHash"];
  delete vnp_Params["vnp_SecureHashType"];

  const secretKey = process.env.VNP_HASH_SECRET!;
  const signData = qs.stringify(sortObject(vnp_Params), { encode: false });
  const hmac = crypto.createHmac("sha512", secretKey);
  const signed = hmac.update(Buffer.from(signData, "utf-8")).digest("hex");

  if (secureHash === signed) {
    const transactionId = parseInt(vnp_Params["vnp_TxnRef"] as string);
    const rspCode = vnp_Params["vnp_ResponseCode"];

    if (rspCode === "00") {
      // Thanh toán thành công
      const transaction = await prisma.transaction.update({
        where: { id: transactionId },
        data: {
          status: "PAID",
          vnp_TransactionNo: vnp_Params["vnp_TransactionNo"] as string,
        },
        include: { enrollment: true },
      });

      // update enrollment
      await prisma.enrollments.update({
        where: { id: transaction.enrollmentId },
        data: { payment_status: "PAID" },
      });

      return res.redirect(
        `/payment-success?courseId=${transaction.enrollment.course_Id}`
      );
    } else {
      // Thất bại
      await prisma.transaction.update({
        where: { id: transactionId },
        data: { status: "FAILED" },
      });

      return res.redirect(`/payment-failed`);
    }
  } else {
    return res.status(400).json({ message: "Checksum failed" });
  }
}
