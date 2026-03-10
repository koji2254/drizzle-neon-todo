import bcrypt from 'bcryptjs';

// The "Cost Factor". 
// 12 is the current industry standard (balanced between security and performance).
// Higher numbers = harder to brute force, but slower for your server.
const SALT_ROUNDS = 12;

/**
 * Transforms a plain password (e.g., "hunter2") into a secure hash.
 * Usage: Call this during Registration or Password Reset.
 */
export async function hashPassword(password: string): Promise<string> {
    return await bcrypt.hash(password, SALT_ROUNDS);
}

/**
 * Verifies if a plain password matches the stored hash.
 * Usage: Call this during Login.
 */
export async function comparePassword(plain: string, hashed: string): Promise<boolean> {
    // bcrypt automatically extracts the salt from the hash to perform the comparison
    return await bcrypt.compare(plain, hashed);
}