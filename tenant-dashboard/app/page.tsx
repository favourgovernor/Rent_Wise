import { db, users } from "./db";

export default async function Home() {
  // Test database connection
  try {
    const result = await db.select().from(users).limit(1);
    console.log('Database connected!');
  } catch (error) {
    console.log('Database not connected yet (this is normal for first run)');
  }
  
  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">Property Management System</h1>
        <p className="text-gray-600">Setup successful! 🎉</p>
        <div className="mt-8 space-x-4">
          <a href="/auth/signup" className="bg-blue-600 text-white px-4 py-2 rounded">
            Register
          </a>
          <a href="/auth/signin" className="bg-gray-600 text-white px-4 py-2 rounded">
            Sign In
          </a>
        </div>
      </div>
    </main>
  );
}