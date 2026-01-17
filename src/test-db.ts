import 'dotenv/config';
import { db } from './db';
import { eq } from 'drizzle-orm';
import { usersTable } from './db/schema';

async function main() {
  // Create a new user
  const user: typeof usersTable.$inferInsert = {
    name: 'John',
    age: 30,
    email: 'john@example.com',
  };

  await db.insert(usersTable).values(user);
  console.log('New user created!');

  // Read all users
  const users = await db.select().from(usersTable);
  console.log('Getting all users from the database: ', users);

  // Update user
  await db
    .update(usersTable)
    .set({
      age: 31,
    })
    .where(eq(usersTable.email, user.email));
  console.log('User info updated!');

  // Read updated user
  const updatedUsers = await db.select().from(usersTable);
  console.log('Updated users: ', updatedUsers);

  // Delete user
  await db.delete(usersTable).where(eq(usersTable.email, user.email));
  console.log('User deleted!');

  // Verify deletion
  const finalUsers = await db.select().from(usersTable);
  console.log('Final users count: ', finalUsers.length);
}

main();
