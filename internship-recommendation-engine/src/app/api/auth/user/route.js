import { NextResponse } from 'next/server';
import clientPromise from '@/lib/mongodb';
import User from '@/models/User';
import emailService from '@/lib/emailService';

export const dynamic = 'force-dynamic';

/**
 * Create or update a user in MongoDB
 */
export async function POST(request) {
  try {
    const {
      email,
      phoneNumber,
      displayName,
      authMethod,
      role,
      profileComplete,
      education,
      skills,
      location,
      experience,
      photoURL
    } = await request.json();

    // Validate required fields
    if (!email && !phoneNumber) {
      console.log('[API POST] Missing email and phoneNumber');
      return NextResponse.json({
        success: false,
        message: 'Either email or phone number is required'
      }, { status: 400 });
    }

    console.log(`[API POST] Processing update/create for: ${email || phoneNumber}`);
    if (photoURL) console.log(`[API POST] Received photoURL: ${photoURL}`);

    // ... (rest of connection logic)

    // Check if user already exists
    // ...

    // ...

    if (existingUser) {
      // Update existing user
      console.log(`[API POST] Updating existing user: ${existingUser._id}`);
      const updateData = {};
      // ... (mapping fields)
      if (photoURL !== undefined) {
        updateData.photoURL = photoURL;
        console.log(`[API POST] Setting photoURL update: ${photoURL}`);
      }

      // ...

      user = await User.update(db, existingUser._id, updateData);
      console.log(`[API POST] Update result user photoURL: ${user?.photoURL}`);

      // ...
    } else {
      // ...
      console.log(`[API POST] Creating new user`);
      if (photoURL) console.log(`[API POST] New user photoURL: ${photoURL}`);
      // ...
    }
  } catch (error) {
    // ...
  }
}

/**
 * Get user by email or phone
 */
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const email = searchParams.get('email');
    const phoneNumber = searchParams.get('phoneNumber');

    console.log(`[API GET] Fetching user: ${email || phoneNumber}`);

    // ...

    // Find user
    let user = null;
    if (email) {
      user = await User.findByEmail(db, email);
    } else if (phoneNumber) {
      user = await User.findByPhone(db, phoneNumber);
    }

    if (user) {
      console.log(`[API GET] Found user: ${user._id}, photoURL: ${user.photoURL}`);
    } else {
      console.log(`[API GET] User not found`);
    }

    if (!user) {
      // ...
    }

    return NextResponse.json({
      success: true,
      user
    });
  } catch (error) {
    console.error('Error in user API:', error);
    return NextResponse.json({
      success: false,
      message: error.message || 'An error occurred while processing your request'
    }, { status: 500 });
  }
}