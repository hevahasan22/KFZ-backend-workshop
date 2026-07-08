import connectDB from "../config/db.js";
import { createAdminIfNotExistsService } from "../modules/auth/auth.service.js";

const seedAdmin = async () => {
  try {
    await connectDB();

    const result = await createAdminIfNotExistsService();

    console.log(result.message);
    console.log(result.admin);

    process.exit(0);
  } catch (error) {
    console.error("Seed admin failed:", error.message);
    process.exit(1);
  }
};

seedAdmin();