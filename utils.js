import { MongoClient } from "mongodb";
import sampleData from "./sample-data.json" with { type: "json" };

export async function seed() {
  const client = new MongoClient(process.env.DATABASE_URI);
  try {
    await client.connect();
    const db = client.db("user_profiles_db");
    const users = db.collection("users");

    await users.deleteMany({});
    await users.insertMany(sampleData);
    console.log("Sample data seeded successfully.");
  } catch (err) {
    console.error("Error seeding data:", err);
  } finally {
    await client.close();
  }
}

export async function addUser() {
  const client = new MongoClient(process.env.DATABASE_URI);
  try {
    await client.connect();
    const db = client.db("user_profiles_db");
    const users = db.collection("users");

    const sampleUser = {
      name: "Alice Johnson",
      email: "alice.johnson@gmail.com",
      age: 28,
      skills: ["Python", "Django", "PostgreSQL"],
    };

    await users.insertOne(sampleUser);
    console.log("User added successfully.");
  } catch (err) {
    console.error("Error adding user:", err);
  } finally {
    await client.close();
  }
}

export async function readUsers() {
    try{
        const client = new MongoClient(process.env.DATABASE_URI);
        await client.connect();
        const db = client.db("user_profiles_db");
        const users = db.collection("users");

        const allUsers = await users.find({}).toArray();
        console.log("Users:");
        allUsers.forEach(user => console.log(user));    
    }catch(err){
        console.error("Error reading users:", err);
    }
}
export async function updateUser(){
    try{
        const client = new MongoClient(process.env.DATABASE_URI);
        await client.connect();
        const db = client.db("user_profiles_db");
        const users = db.collection("users");

        await users.updateOne(
            { email: "alice.johnson@gmail.com"} ,
            { $set: { age: 30 } }
        );
        const updatedUser = await users.findOne({ email: "alice.johnson@gmail.com"})
        console.log("User updated successfully.");
        console.log(updatedUser);
        
    }
    catch(err){
        console.error("Error updating user:", err);
    }
}
export async function deleteUser() {
    try{
        const client = new MongoClient(process.env.DATABASE_URI);
        await client.connect();
        const db = client.db("user_profiles_db");
        const users = db.collection("users");

        await users.deleteOne({ email: "alice.johnson@gmail.com" });
        console.log("User deleted successfully.");
    }catch(err){
        console.error("Error deleting user:", err);
    }
}

export async function deleteAllUsers() {
    try{
        const client = new MongoClient(process.env.DATABASE_URI);
        await client.connect();
        const db = client.db("user_profiles_db");
        const users = db.collection("users");

        await users.deleteMany({});
        console.log("All users deleted successfully.");
    }catch(err){
        console.error("Error deleting all users:", err);
    }
}