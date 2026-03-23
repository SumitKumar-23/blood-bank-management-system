import mongoose from "mongoose";
import dotenv from "dotenv";
import Donor from "./models/donorModel.js";
import Facility from "./models/facilityModel.js";

dotenv.config();

mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("MongoDB connected ✅"))
  .catch(err => console.error(err));

const seedTestUsers = async () => {
  try {
    // 📊 Test Donor
    const testDonor = new Donor({
      fullName: "John Doe",
      email: "donor@test.com",
      password: "donor123",
      phone: "9876543210",
      bloodGroup: "O+",
      age: 30,
      gender: "Male",
      weight: 70,
      eligibleToDonate: true,
      address: {
        street: "123 Main Street",
        city: "Mumbai",
        state: "Maharashtra",
        pincode: "400001"
      }
    });

    // Remove existing donor if exists
    await Donor.deleteMany({ email: "donor@test.com" });
    await testDonor.save();
    console.log("✅ Test Donor created: donor@test.com / donor123");

    // 🏥 Test Hospital
    const testHospital = new Facility({
      name: "City Medical Center",
      email: "hospital@test.com",
      password: "hospital123",
      phone: "9876543211",
      emergencyContact: "9876543212",
      registrationNumber: "HOS001",
      facilityType: "hospital",
      role: "hospital",
      facilityCategory: "Private",
      status: "approved",
      address: {
        street: "456 Hospital Lane",
        city: "Mumbai",
        state: "Maharashtra",
        pincode: "400002"
      },
      documents: {
        registrationProof: {
          url: "https://example.com/doc.pdf",
          filename: "hospital-reg.pdf"
        }
      }
    });

    // Remove existing hospital if exists
    await Facility.deleteMany({ email: "hospital@test.com" });
    await testHospital.save();
    console.log("✅ Test Hospital created: hospital@test.com / hospital123");

    // 🧪 Test Blood Lab
    const testBloodLab = new Facility({
      name: "Central Blood Bank",
      email: "bloodlab@test.com",
      password: "bloodlab123",
      phone: "9876543213",
      emergencyContact: "9876543214",
      registrationNumber: "LAB001",
      facilityType: "blood-lab",
      role: "blood-lab",
      facilityCategory: "Government",
      status: "approved",
      address: {
        street: "789 Lab Street",
        city: "Mumbai",
        state: "Maharashtra",
        pincode: "400003"
      },
      documents: {
        registrationProof: {
          url: "https://example.com/doc.pdf",
          filename: "bloodlab-reg.pdf"
        }
      }
    });

    // Remove existing blood lab if exists
    await Facility.deleteMany({ email: "bloodlab@test.com" });
    await testBloodLab.save();
    console.log("✅ Test Blood Lab created: bloodlab@test.com / bloodlab123");

    console.log("\n📋 All test users seeded successfully!\n");
    console.log("Login Credentials:");
    console.log("─────────────────────────────────────");
    console.log("👤 Admin:      suraj@admin.com / bbms@admin");
    console.log("🩸 Donor:      donor@test.com / donor123");
    console.log("🏥 Hospital:   hospital@test.com / hospital123");
    console.log("🧪 Blood Lab:  bloodlab@test.com / bloodlab123");
    console.log("─────────────────────────────────────\n");

    process.exit();
  } catch (error) {
    console.error("❌ Error:", error.message);
    process.exit(1);
  }
};

seedTestUsers();
