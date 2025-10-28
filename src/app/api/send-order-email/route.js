import { NextResponse } from 'next/server';
import { emailService } from '../../emailService';

export async function POST(request) {
  try {
    const orderData = await request.json();

    // Validate required fields
    if (!orderData || !orderData.email) {
      return NextResponse.json(
        { success: false, error: 'بيانات الطلب أو البريد الإلكتروني مفقودة' },
        { status: 400 }
      );
    }

    // Send email
    const result = await emailService.sendPubTheraOrderConfirmation(orderData);

    return NextResponse.json({
      success: true,
      message: 'تم إرسال إيميل التأكيد بنجاح',
      messageId: result.messageId
    });

  } catch (error) {
    console.error('Error sending order confirmation email:', error);
    
    return NextResponse.json(
      { 
        success: false, 
        error: error.message || 'فشل إرسال الإيميل',
        details: error.toString()
      },
      { status: 500 }
    );
  }
}
