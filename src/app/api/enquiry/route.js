import { NextResponse } from 'next/server';
import clientPromise from '@/lib/mongodb';

export async function POST(request) {
  try {
    const data = await request.json();
    const { name, email, phone } = data;

    // Validate name
    if (!name || typeof name !== 'string' || !name.trim()) {
      return NextResponse.json(
        { success: false, message: 'Name is required' },
        { status: 400 }
      );
    }
    if (name.trim().length < 2) {
      return NextResponse.json(
        { success: false, message: 'Name must be at least 2 characters' },
        { status: 400 }
      );
    }

    // Validate email
    if (!email || typeof email !== 'string' || !email.trim()) {
      return NextResponse.json(
        { success: false, message: 'Email is required' },
        { status: 400 }
      );
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      return NextResponse.json(
        { success: false, message: 'Valid email is required' },
        { status: 400 }
      );
    }

    // Validate phone
    if (!phone || typeof phone !== 'string' || !phone.trim()) {
      return NextResponse.json(
        { success: false, message: 'Phone number is required' },
        { status: 400 }
      );
    }
    const phoneRegex = /^\d{10}$/;
    if (!phoneRegex.test(phone.trim())) {
      return NextResponse.json(
        { success: false, message: 'Phone number must be exactly 10 digits' },
        { status: 400 }
      );
    }

    // Save data to MongoDB
    const client = await clientPromise;
    const db = client.db();
    const result = await db.collection('enquiries').insertOne({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      createdAt: new Date()
    });

    // Return success response
    return NextResponse.json(
      { success: true, message: 'Enquiry submitted successfully', id: result.insertedId },
      { status: 200 }
    );
  } catch (error) {
    console.error('API Error:', error);
    const isParseError = error instanceof SyntaxError;
    return NextResponse.json(
      { success: false, message: isParseError ? 'Invalid JSON payload' : 'Failed to submit enquiry due to server error' },
      { status: isParseError ? 400 : 500 }
    );
  }
}
