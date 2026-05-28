require("dotenv").config();

const { MongoClient } = require("mongodb");
const bcrypt = require("bcryptjs");

const uri = process.env.MONGO_URI;

// ✅ Create Admin Function
async function createAdmin() {

  // ✅ Mongo Client
  const client = new MongoClient(uri);

  try {

    // ✅ Connect MongoDB
    await client.connect();

    console.log("✅ MongoDB Connected");

    // ✅ Database
    const db = client.db("blooddonation");

    // ✅ Check Existing Admin
    const existingAdmin = await db
      .collection("admins")
      .findOne({ username: "admin" });

    if (existingAdmin) {

      console.log("⚠️ Admin already exists");

      // 🔥 OPTIONAL:
      // Update role if missing
      if (!existingAdmin.role) {

        await db.collection("admins").updateOne(
          { username: "admin" },
          {
            $set: {
              role: "superadmin"
            }
          }
        );

        console.log("✅ Existing admin updated to superadmin");
      }

      return;
    }

    // ✅ Hash Password
    const hashedPassword = await bcrypt.hash("Ajay@1#1", 10);

    // ✅ Insert Admin
    await db.collection("admins").insertOne({

      username: "admin",

      password: hashedPassword,

      role: "superadmin"

    });

    console.log("✅ Superadmin created successfully");

    console.log("================================");

    console.log("USERNAME: admin2");

    console.log("PASSWORD: Ajay@1");

    console.log("================================");

  } catch (err) {

    console.error("❌ Error:", err);

  } finally {

    // ✅ Close Connection
    await client.close();

    console.log("🔌 MongoDB Connection Closed");
  }
}

// ✅ Run
createAdmin();