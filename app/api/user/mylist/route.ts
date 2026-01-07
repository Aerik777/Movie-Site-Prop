import { auth } from '@/auth';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import { NextResponse } from 'next/server';

export async function GET() {
  const session = await auth();
  if (!session?.user?.email) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  await dbConnect();
  const user = await User.findOne({ email: session.user.email }).lean();

  if (!user) {
    return NextResponse.json({ message: 'User not found' }, { status: 404 });
  }

  return NextResponse.json(user.myList);
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.email) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { id, type, title, poster } = await req.json();

    await dbConnect();
    const user = await User.findOne({ email: session.user.email });

    if (!user) {
      return NextResponse.json({ message: 'User not found' }, { status: 404 });
    }

    const isAlreadyAdded = user.myList.some((item: any) => item.id === id);

    if (isAlreadyAdded) {
      return NextResponse.json(
        { message: 'Item already in list' },
        { status: 400 }
      );
    }

    user.myList.push({ id, type, title, poster });
    await user.save();

    return NextResponse.json({ message: 'Added to list', myList: user.myList });
  } catch (error) {
    console.error('Error adding to list:', error);
    return NextResponse.json(
      { message: 'Internal Server Error' },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  const session = await auth();
  if (!session?.user?.email) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { id } = await req.json();

    await dbConnect();
    const user = await User.findOne({ email: session.user.email });

    if (!user) {
      return NextResponse.json({ message: 'User not found' }, { status: 404 });
    }

    user.myList = user.myList.filter((item: any) => item.id !== id);
    await user.save();

    return NextResponse.json({
      message: 'Removed from list',
      myList: user.myList,
    });
  } catch (error) {
    console.error('Error removing from list:', error);
    return NextResponse.json(
      { message: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
