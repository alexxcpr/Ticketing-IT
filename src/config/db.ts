import mongoose from 'mongoose';
import config from './config'
import { User } from '../models/user'
import { Ticket } from '../models/ticket'

export async function connectToMongoDB() {
  try {
    if (config.dbUser === "tbd") {
        throw new Error("DB_USER is not defined as environment variable")
    }
    if (config.dbPassword === "tbd") {
        throw new Error("DB_PASSWORD is not defined as environment variable")
    }
    if (config.dbName === "tbd") {
      throw new Error("DB_NAME is not defined as environment variable")
    }

    const dbUser = encodeURIComponent(config.dbUser);
    const dbPassword = encodeURIComponent(config.dbPassword);
    
    await mongoose.connect(
      `mongodb+srv://${dbUser}:${dbPassword}@tickete-cluster.npsjtcx.mongodb.net/`, {
        dbName: config.dbName
      });

    // Automatically creates the database, collections and indexes
    await Promise.all([User.init(), Ticket.init()])

    console.log("You successfully connected to MongoDB!");
    return mongoose;
  } catch (err) {
    console.dir(err);
  }
}

// Call this only when your application terminates
export async function disconnectFromMongoDB() {
  await mongoose.connection.close();
}