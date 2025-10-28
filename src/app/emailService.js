import nodemailer from "nodemailer";

// Validate SMTP configuration
const smtpConfig = {
  service: "gmail",
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT || 587,
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
};

// Check if required SMTP variables are set
const isSmtpConfigured = () => {
  return smtpConfig.host && smtpConfig.auth.user && smtpConfig.auth.pass;
};

let transporter = null;

if (isSmtpConfigured()) {
  transporter = nodemailer.createTransport(smtpConfig);

  // console.log("Email service configured with host:", smtpConfig.host);
} else {
  console.warn("SMTP configuration is incomplete. Missing variables:", {
    host: !!smtpConfig.host,
    user: !!smtpConfig.auth.user,
    pass: !!smtpConfig.auth.pass,
  });
}

export const emailService = {
  async sendEmail(to, subject, html, text = "") {
    if (!transporter) {
      throw new Error(
        "Email service is not configured. Please check SMTP settings: SMTP_HOST, SMTP_USER, SMTP_PASS"
      );
    }

    try {
      const mailOptions = {
        from: process.env.SMTP_FROM || process.env.SMTP_USER,
        to,
        subject,
        html,
        text,
      };

      // console.log("Sending email to:", to);
      // console.log("Email subject:", subject);

      const info = await transporter.sendMail(mailOptions);
      // console.log("Email sent successfully. Message ID:", info.messageId);
      return { success: true, messageId: info.messageId };
    } catch (error) {
      console.error("Email sending failed:", error);
      throw new Error(`Failed to send email: ${error.message}`);
    }
  },

  async sendConsultationReply(consultation, replyMessage, adminName = "Admin") {
    if (!consultation || !consultation.email) {
      throw new Error("Invalid consultation data or missing email");
    }

    const subject = `Reply to your consultation request - ${consultation.name}`;
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #333;">Hello ${consultation.name},</h2>

        <p>Thank you for your consultation request. Here's our response:</p>

        <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <p style="margin: 0; line-height: 1.6;">${replyMessage.replace(
            /\n/g,
            "<br>"
          )}</p>
        </div>

        <p><strong>Your original message:</strong></p>
        <blockquote style="border-left: 4px solid #ccc; padding-left: 16px; margin: 16px 0; color: #666;">
          ${consultation.message}
        </blockquote>

        <p>If you have any further questions, please don't hesitate to contact us.</p>

        <p>Best regards,<br>${adminName}<br>Olivia Team</p>

        <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;">
        <p style="font-size: 12px; color: #666;">
          This email was sent in response to your consultation request.
        </p>
      </div>
    `;

    const text = `
Hello ${consultation.name},

Thank you for your consultation request. Here's our response:

${replyMessage}

Your original message:
${consultation.message}

If you have any further questions, please don't hesitate to contact us.

Best regards,
${adminName}
Olivia Team
    `;

    return this.sendEmail(consultation.email, subject, html, text);
  },
  async sendContactReply(contact, replyMessage, adminName = "Admin") {
    if (!contact || !contact.email) {
      throw new Error("Invalid contact data or missing email");
    }

    const subject = `Reply to your contact request - ${contact.name}`;
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #333;">Hello ${contact.name},</h2>

        <p>Thank you for your contact request. Here's our response:</p>

        <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <p style="margin: 0; line-height: 1.6;">${replyMessage.replace(
            /\n/g,
            "<br>"
          )}</p>
        </div>

        <p><strong>Your original message:</strong></p>
        <blockquote style="border-left: 4px solid #ccc; padding-left: 16px; margin: 16px 0; color: #666;">
          ${contact.message}
        </blockquote>

        <p>If you have any further questions, please don't hesitate to contact us.</p>

        <p>Best regards,<br>${adminName}<br>Olivia Team</p>

        <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;">
        <p style="font-size: 12px; color: #666;">
          This email was sent in response to your contact request.
        </p>
      </div>
    `;

    const text = `
Hello ${contact.name},

Thank you for your contact request. Here's our response:

${replyMessage}

Your original message:
${contact.message}

If you have any further questions, please don't hesitate to contact us.

Best regards,
${adminName}
Olivia Team
    `;

    return this.sendEmail(contact.email, subject, html, text);
  },
  async sendPropertyReply(property, replyMessage, adminName = "Admin") {
    if (!property || !property.email) {
      throw new Error("Invalid property data or missing email");
    }

    const subject = `Reply to your property request - ${property.name}`;
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #333;">Hello ${property.name},</h2>

        <p>Thank you for your property request. Here's our response:</p>

        <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <p style="margin: 0; line-height: 1.6;">${replyMessage.replace(
            /\n/g,
            "<br>"
          )}</p>
        </div>

        <p><strong>Your original message:</strong></p>
        <blockquote style="border-left: 4px solid #ccc; padding-left: 16px; margin: 16px 0; color: #666;">
          ${property.message}
        </blockquote>

        <p>If you have any further questions, please don't hesitate to contact us.</p>

        <p>Best regards,<br>${adminName}<br>Olivia Team</p>

        <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;">
        <p style="font-size: 12px; color: #666;">
          This email was sent in response to your property request.
        </p>
      </div>
    `;

    const text = `
Hello ${property.name},

Thank you for your property request. Here's our response:

${replyMessage}

Your original message:
${property.message}

If you have any further questions, please don't hesitate to contact us.

Best regards,
${adminName}
Olivia Team
    `;

    return this.sendEmail(property.email, subject, html, text);
  },

  /**
   * إرسال إيميل تأكيد الطلب للعميل
   */
  async sendOrderConfirmationToCustomer(order, customerEmail, customerName) {
    if (!order) {
      throw new Error("بيانات الطلب غير صحيحة");
    }

    const orderNumber = `ORD-${order._id.toString().slice(-6).toUpperCase()}`;
    const subject = `تأكيد طلبك رقم ${orderNumber} - Olivia`;
    
    // حساب تفاصيل الطلب
    const itemsHtml = order.items.map(item => `
      <tr>
        <td style="padding: 10px; border-bottom: 1px solid #eee;">
          ${item.product?.name || 'منتج'}
        </td>
        <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: center;">
          ${item.color} - ${item.size}
        </td>
        <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: center;">
          ${item.quantity}
        </td>
        <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: right;">
          ${item.priceAtPurchase} جنيه
        </td>
      </tr>
    `).join('');

    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; direction: rtl;">
        <div style="background-color: #f8f9fa; padding: 20px; text-align: center;">
          <h1 style="color: #333; margin: 0;">Olivia</h1>
          <p style="color: #666; margin: 5px 0;">شكراً لك على طلبك!</p>
        </div>

        <div style="padding: 20px;">
          <h2 style="color: #333;">مرحباً ${customerName},</h2>
          
          <p>تم استلام طلبك بنجاح وسيتم معالجته قريباً.</p>
          
          <div style="background-color: #e3f2fd; padding: 15px; border-radius: 8px; margin: 20px 0;">
            <h3 style="margin: 0 0 10px 0; color: #1976d2;">تفاصيل الطلب</h3>
            <p><strong>رقم الطلب:</strong> ${orderNumber}</p>
            <p><strong>تاريخ الطلب:</strong> ${new Date(order.createdAt).toLocaleDateString('ar-EG')}</p>
            <p><strong>طريقة الدفع:</strong> ${order.paymentMethod === 'COD' ? 'الدفع عند الاستلام' : order.paymentMethod}</p>
          </div>

          <h3 style="color: #333;">المنتجات المطلوبة:</h3>
          <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
            <thead>
              <tr style="background-color: #f5f5f5;">
                <th style="padding: 10px; text-align: right; border-bottom: 2px solid #ddd;">المنتج</th>
                <th style="padding: 10px; text-align: center; border-bottom: 2px solid #ddd;">المواصفات</th>
                <th style="padding: 10px; text-align: center; border-bottom: 2px solid #ddd;">الكمية</th>
                <th style="padding: 10px; text-align: right; border-bottom: 2px solid #ddd;">السعر</th>
              </tr>
            </thead>
            <tbody>
              ${itemsHtml}
            </tbody>
          </table>

          <div style="background-color: #f5f5f5; padding: 15px; border-radius: 8px; margin: 20px 0;">
            <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
              <span>المجموع الفرعي:</span>
              <span>${(order.totalAmount - order.shippingFee + order.discountAmount).toFixed(2)} جنيه</span>
            </div>
            ${order.discountAmount > 0 ? `
            <div style="display: flex; justify-content: space-between; margin-bottom: 10px; color: #4caf50;">
              <span>الخصم:</span>
              <span>-${order.discountAmount} جنيه</span>
            </div>
            ` : ''}
            <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
              <span>رسوم الشحن:</span>
              <span>${order.shippingFee} جنيه</span>
            </div>
            <hr style="border: none; border-top: 1px solid #ddd; margin: 10px 0;">
            <div style="display: flex; justify-content: space-between; font-weight: bold; font-size: 18px;">
              <span>الإجمالي:</span>
              <span>${order.totalAmount} جنيه</span>
            </div>
          </div>

          <h3 style="color: #333;">عنوان الشحن:</h3>
          <div style="background-color: #f9f9f9; padding: 15px; border-radius: 8px;">
            <p><strong>${order.shippingAddress.fullName}</strong></p>
            <p>${order.shippingAddress.street}</p>
            <p>${order.shippingAddress.city}, ${order.shippingAddress.country}</p>
            <p>الهاتف: ${order.shippingAddress.phone}</p>
          </div>

          <div style="background-color: #fff3cd; padding: 15px; border-radius: 8px; margin: 20px 0;">
            <p style="margin: 0;"><strong>ملاحظة:</strong> سيتم التواصل معك قريباً لتأكيد الطلب وتحديد موعد التسليم.</p>
          </div>

          <p>إذا كان لديك أي استفسارات، لا تتردد في التواصل معنا.</p>

          <p>شكراً لاختيارك Olivia!</p>
        </div>

        <div style="background-color: #f8f9fa; padding: 20px; text-align: center; border-top: 1px solid #eee;">
          <p style="margin: 0; font-size: 12px; color: #666;">
            هذا الإيميل تم إرساله تلقائياً، يرجى عدم الرد عليه.
          </p>
        </div>
      </div>
    `;

    const text = `
مرحباً ${customerName},

تم استلام طلبك بنجاح!

تفاصيل الطلب:
رقم الطلب: ${orderNumber}
تاريخ الطلب: ${new Date(order.createdAt).toLocaleDateString('ar-EG')}
الإجمالي: ${order.totalAmount} جنيه

سيتم التواصل معك قريباً لتأكيد الطلب.

شكراً لاختيارك Olivia!
    `;

    return this.sendEmail(customerEmail, subject, html, text);
  },

  /**
   * إرسال إشعار طلب جديد للشركة
   */
  async sendNewOrderNotificationToCompany(order) {
    if (!order) {
      throw new Error("بيانات الطلب غير صحيحة");
    }

    const companyEmail = process.env.COMPANY_EMAIL || process.env.SMTP_USER;
    if (!companyEmail) {
      throw new Error("إيميل الشركة غير محدد");
    }

    const orderNumber = `ORD-${order._id.toString().slice(-6).toUpperCase()}`;
    const subject = `طلب جديد رقم ${orderNumber} - يتطلب المعالجة`;
    
    const customerInfo = order.isGuestOrder ? order.guestInfo : {
      name: order.user?.name || 'غير محدد',
      email: order.user?.email || 'غير محدد',
      phone: order.user?.phone || 'غير محدد'
    };

    // حساب تفاصيل الطلب
    const itemsHtml = order.items.map(item => `
      <tr>
        <td style="padding: 8px; border-bottom: 1px solid #eee;">
          ${item.product?.name || 'منتج'}
        </td>
        <td style="padding: 8px; border-bottom: 1px solid #eee; text-align: center;">
          ${item.color} - ${item.size}
        </td>
        <td style="padding: 8px; border-bottom: 1px solid #eee; text-align: center;">
          ${item.quantity}
        </td>
        <td style="padding: 8px; border-bottom: 1px solid #eee; text-align: right;">
          ${item.priceAtPurchase} جنيه
        </td>
      </tr>
    `).join('');

    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 700px; margin: 0 auto; direction: rtl;">
        <div style="background-color: #d32f2f; color: white; padding: 20px; text-align: center;">
          <h1 style="margin: 0;">🔔 طلب جديد يتطلب المعالجة</h1>
          <p style="margin: 5px 0;">رقم الطلب: ${orderNumber}</p>
        </div>

        <div style="padding: 20px;">
          <div style="background-color: #ffebee; padding: 15px; border-radius: 8px; margin-bottom: 20px; border-left: 4px solid #d32f2f;">
            <h3 style="margin: 0 0 10px 0; color: #d32f2f;">معلومات الطلب</h3>
            <p><strong>رقم الطلب:</strong> ${orderNumber}</p>
            <p><strong>تاريخ الطلب:</strong> ${new Date(order.createdAt).toLocaleString('ar-EG')}</p>
            <p><strong>قيمة الطلب:</strong> ${order.totalAmount} جنيه</p>
            <p><strong>طريقة الدفع:</strong> ${order.paymentMethod === 'COD' ? 'الدفع عند الاستلام' : order.paymentMethod}</p>
            <p><strong>حالة الدفع:</strong> ${order.paymentStatus}</p>
          </div>

          <div style="background-color: #e3f2fd; padding: 15px; border-radius: 8px; margin-bottom: 20px;">
            <h3 style="margin: 0 0 10px 0; color: #1976d2;">معلومات العميل</h3>
            <p><strong>الاسم:</strong> ${customerInfo.name}</p>
            <p><strong>الإيميل:</strong> ${customerInfo.email}</p>
            <p><strong>الهاتف:</strong> ${customerInfo.phone}</p>
            <p><strong>نوع الطلب:</strong> ${order.isGuestOrder ? 'زائر' : 'عضو مسجل'}</p>
          </div>

          <h3 style="color: #333;">المنتجات المطلوبة:</h3>
          <table style="width: 100%; border-collapse: collapse; margin: 20px 0; border: 1px solid #ddd;">
            <thead>
              <tr style="background-color: #f5f5f5;">
                <th style="padding: 10px; text-align: right; border-bottom: 2px solid #ddd;">المنتج</th>
                <th style="padding: 10px; text-align: center; border-bottom: 2px solid #ddd;">المواصفات</th>
                <th style="padding: 10px; text-align: center; border-bottom: 2px solid #ddd;">الكمية</th>
                <th style="padding: 10px; text-align: right; border-bottom: 2px solid #ddd;">السعر</th>
              </tr>
            </thead>
            <tbody>
              ${itemsHtml}
            </tbody>
          </table>

          <div style="background-color: #f5f5f5; padding: 15px; border-radius: 8px; margin: 20px 0;">
            <h4 style="margin: 0 0 10px 0;">ملخص الطلب:</h4>
            <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
              <span>المجموع الفرعي:</span>
              <span>${(order.totalAmount - order.shippingFee + order.discountAmount).toFixed(2)} جنيه</span>
            </div>
            ${order.discountAmount > 0 ? `
            <div style="display: flex; justify-content: space-between; margin-bottom: 5px; color: #4caf50;">
              <span>الخصم:</span>
              <span>-${order.discountAmount} جنيه</span>
            </div>
            ` : ''}
            <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
              <span>رسوم الشحن:</span>
              <span>${order.shippingFee} جنيه</span>
            </div>
            <hr style="border: none; border-top: 1px solid #ddd; margin: 10px 0;">
            <div style="display: flex; justify-content: space-between; font-weight: bold; font-size: 16px;">
              <span>الإجمالي:</span>
              <span>${order.totalAmount} جنيه</span>
            </div>
          </div>

          <h3 style="color: #333;">عنوان الشحن:</h3>
          <div style="background-color: #fff3e0; padding: 15px; border-radius: 8px;">
            <p><strong>${order.shippingAddress.fullName}</strong></p>
            <p>${order.shippingAddress.street}</p>
            <p>${order.shippingAddress.city}, ${order.shippingAddress.country}</p>
            <p>الهاتف: ${order.shippingAddress.phone}</p>
          </div>

          <div style="background-color: #fff3cd; padding: 15px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #ffc107;">
            <p style="margin: 0;"><strong>⚠️ إجراءات مطلوبة:</strong></p>
            <ul style="margin: 10px 0;">
              <li>التحقق من توفر المنتجات</li>
              <li>التواصل مع العميل لتأكيد الطلب</li>
              <li>تحديث حالة الطلب في النظام</li>
              <li>ترتيب عملية الشحن</li>
            </ul>
          </div>
        </div>

        <div style="background-color: #f8f9fa; padding: 15px; text-align: center; border-top: 1px solid #eee;">
          <p style="margin: 0; font-size: 12px; color: #666;">
            تم إرسال هذا الإشعار تلقائياً من نظام إدارة الطلبات - Olivia
          </p>
        </div>
      </div>
    `;

    const text = `
طلب جديد يتطلب المعالجة!

رقم الطلب: ${orderNumber}
تاريخ الطلب: ${new Date(order.createdAt).toLocaleString('ar-EG')}
قيمة الطلب: ${order.totalAmount} جنيه

معلومات العميل:
الاسم: ${customerInfo.name}
الإيميل: ${customerInfo.email}
الهاتف: ${customerInfo.phone}

عنوان الشحن:
${order.shippingAddress.fullName}
${order.shippingAddress.street}
${order.shippingAddress.city}, ${order.shippingAddress.country}

يرجى معالجة هذا الطلب في أقرب وقت ممكن.
    `;

    return this.sendEmail(companyEmail, subject, html, text);
  },

  /**
   * إرسال إيميلات تأكيد الطلب (للعميل والشركة)
   */
  async sendOrderConfirmationEmails(order) {
    if (!order) {
      throw new Error("بيانات الطلب غير صحيحة");
    }

    const results = {
      customerEmail: { success: false, error: null },
      companyEmail: { success: false, error: null }
    };

    // تحديد معلومات العميل
    const customerEmail = order.isGuestOrder ? order.guestInfo.email : order.user?.email;
    const customerName = order.isGuestOrder ? order.guestInfo.name : order.user?.name;

    // إرسال إيميل للعميل
    if (customerEmail) {
      try {
        await this.sendOrderConfirmationToCustomer(order, customerEmail, customerName);
        results.customerEmail.success = true;
      } catch (error) {
        console.error("فشل إرسال إيميل تأكيد الطلب للعميل:", error);
        results.customerEmail.error = error.message;
      }
    } else {
      results.customerEmail.error = "إيميل العميل غير متوفر";
    }

    // إرسال إشعار للشركة
    try {
      await this.sendNewOrderNotificationToCompany(order);
      results.companyEmail.success = true;
    } catch (error) {
      console.error("فشل إرسال إشعار الطلب للشركة:", error);
      results.companyEmail.error = error.message;
    }

    return results;
  },

  /**
   * إرسال إيميل تأكيد طلب PubThera للعميل
   */
  async sendPubTheraOrderConfirmation(orderData) {
    if (!orderData || !orderData.email) {
      throw new Error("بيانات الطلب أو البريد الإلكتروني غير صحيحة");
    }

    const subject = `تأكيد طلبك من PubThera 🎉`;
    
    // إنشاء جدول المنتجات
    const itemsHtml = orderData.items.map(item => `
      <tr>
        <td style="padding: 12px; border-bottom: 1px solid #e5e7eb; text-align: right;">
          ${item.name || item.nameAr}
        </td>
        <td style="padding: 12px; border-bottom: 1px solid #e5e7eb; text-align: center;">
          ${item.quantity}
        </td>
        <td style="padding: 12px; border-bottom: 1px solid #e5e7eb; text-align: right;">
          ${item.price} جنيه
        </td>
        <td style="padding: 12px; border-bottom: 1px solid #e5e7eb; text-align: right; font-weight: bold;">
          ${item.price * item.quantity} جنيه
        </td>
      </tr>
    `).join('');

    const html = `
      <!DOCTYPE html>
      <html dir="rtl" lang="ar">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <meta http-equiv="X-UA-Compatible" content="IE=edge">
        <style>
          /* Reset styles */
          body, table, td, a { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
          table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
          img { -ms-interpolation-mode: bicubic; border: 0; height: auto; line-height: 100%; outline: none; text-decoration: none; }
          
          /* Responsive styles */
          @media only screen and (max-width: 600px) {
            .email-container { width: 100% !important; }
            .mobile-padding { padding: 15px !important; }
            .mobile-font-large { font-size: 24px !important; }
            .mobile-font-medium { font-size: 16px !important; }
            .mobile-font-small { font-size: 13px !important; }
            .mobile-hide { display: none !important; }
            .mobile-center { text-align: center !important; }
            .mobile-full-width { width: 100% !important; display: block !important; }
            
            /* Table responsive */
            .responsive-table { width: 100% !important; }
            .responsive-table th,
            .responsive-table td { 
              padding: 8px 4px !important;
              font-size: 12px !important;
            }
            
            /* Customer info table */
            .info-table td:first-child {
              width: 100px !important;
              font-size: 12px !important;
            }
            .info-table td {
              font-size: 12px !important;
              word-break: break-word;
            }
          }
        </style>
      </head>
      <body style="margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f5f5f5;">
        <div class="email-container" style="max-width: 600px; margin: 0 auto; background-color: #ffffff;">
          
          <!-- Header -->
          <div class="mobile-padding" style="background: linear-gradient(135deg, #E03C31 0%, #c73529 100%); color: white; padding: 30px 20px; text-align: center;">
            <h1 class="mobile-font-large" style="margin: 0; font-size: 28px; font-weight: bold;">PubThera</h1>
            <p class="mobile-font-small" style="margin: 10px 0 0 0; font-size: 16px; opacity: 0.95;">شكراً لثقتك بنا! 🎉</p>
          </div>

          <!-- Success Message -->
          <div class="mobile-padding" style="background-color: #f0f9ff; border-right: 4px solid #0369a1; padding: 20px; margin: 20px;">
            <div style="display: flex; align-items: center;">
              <div style="font-size: 40px; margin-left: 15px;">✓</div>
              <div>
                <h2 style="margin: 0; color: #0369a1; font-size: 20px;">تم استلام طلبك بنجاح!</h2>
                <p style="margin: 5px 0 0 0; color: #0369a1; font-size: 14px;">سنتواصل معك قريباً لتأكيد الطلب وترتيب التوصيل</p>
              </div>
            </div>
          </div>

          <!-- Customer Info -->
          <div class="mobile-padding" style="padding: 0 20px;">
            <div class="mobile-padding" style="background-color: #f9fafb; border-radius: 8px; padding: 20px; margin-bottom: 20px;">
              <h3 class="mobile-font-medium" style="margin: 0 0 15px 0; color: #1f2937; font-size: 18px; border-bottom: 2px solid #E03C31; padding-bottom: 8px;">
                👤 معلومات العميل
              </h3>
              <table class="info-table" style="width: 100%; font-size: 14px; color: #4b5563;">
                <tr>
                  <td style="padding: 8px 0; font-weight: bold; width: 120px;">الاسم:</td>
                  <td style="padding: 8px 0;">${orderData.name}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; font-weight: bold;">البريد الإلكتروني:</td>
                  <td style="padding: 8px 0;">${orderData.email}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; font-weight: bold;">الهاتف:</td>
                  <td style="padding: 8px 0;">${orderData.phone}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; font-weight: bold;">العنوان:</td>
                  <td style="padding: 8px 0;">${orderData.address}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; font-weight: bold;">المدينة:</td>
                  <td style="padding: 8px 0;">${orderData.city}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; font-weight: bold;">منطقة التوصيل:</td>
                  <td style="padding: 8px 0;">${orderData.deliveryArea}</td>
                </tr>
                ${orderData.notes ? `
                <tr>
                  <td style="padding: 8px 0; font-weight: bold;">ملاحظات:</td>
                  <td style="padding: 8px 0;">${orderData.notes}</td>
                </tr>
                ` : ''}
              </table>
            </div>

            <!-- Products -->
            <div class="mobile-padding" style="background-color: #f9fafb; border-radius: 8px; padding: 20px; margin-bottom: 20px;">
              <h3 class="mobile-font-medium" style="margin: 0 0 15px 0; color: #1f2937; font-size: 18px; border-bottom: 2px solid #E03C31; padding-bottom: 8px;">
                🛍️ المنتجات المطلوبة
              </h3>
              <table class="responsive-table" style="width: 100%; border-collapse: collapse; font-size: 14px;">
                <thead>
                  <tr style="background-color: #f3f4f6;">
                    <th style="padding: 12px; text-align: right; border-bottom: 2px solid #d1d5db;">المنتج</th>
                    <th style="padding: 12px; text-align: center; border-bottom: 2px solid #d1d5db;">الكمية</th>
                    <th style="padding: 12px; text-align: right; border-bottom: 2px solid #d1d5db;">السعر</th>
                    <th style="padding: 12px; text-align: right; border-bottom: 2px solid #d1d5db;">الإجمالي</th>
                  </tr>
                </thead>
                <tbody>
                  ${itemsHtml}
                </tbody>
              </table>
            </div>

            <!-- Order Summary -->
            <div class="mobile-padding" style="background-color: #f9fafb; border-radius: 8px; padding: 20px; margin-bottom: 20px;">
              <h3 class="mobile-font-medium" style="margin: 0 0 15px 0; color: #1f2937; font-size: 18px; border-bottom: 2px solid #E03C31; padding-bottom: 8px;">
                💰 ملخص الطلب
              </h3>
              <table class="info-table" style="width: 100%; font-size: 14px; color: #4b5563;">
                <tr>
                  <td style="padding: 8px 0;">المجموع الفرعي:</td>
                  <td style="padding: 8px 0; text-align: left; font-weight: bold;">${orderData.subtotal} جنيه</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0;">رسوم التوصيل:</td>
                  <td style="padding: 8px 0; text-align: left; font-weight: bold;">${orderData.deliveryFee} جنيه</td>
                </tr>
                ${orderData.discount > 0 ? `
                <tr style="color: #22c55e;">
                  <td style="padding: 8px 0;">الخصم:</td>
                  <td style="padding: 8px 0; text-align: left; font-weight: bold;">-${orderData.discount} جنيه</td>
                </tr>
                ` : ''}
                ${orderData.promoCode ? `
                <tr>
                  <td style="padding: 8px 0;">كود الخصم:</td>
                  <td style="padding: 8px 0; text-align: left; font-weight: bold;">${orderData.promoCode}</td>
                </tr>
                ` : ''}
                <tr style="border-top: 2px solid #E03C31;">
                  <td style="padding: 12px 0; font-size: 18px; font-weight: bold; color: #E03C31;">الإجمالي:</td>
                  <td style="padding: 12px 0; text-align: left; font-size: 20px; font-weight: bold; color: #E03C31;">${orderData.total} جنيه</td>
                </tr>
              </table>
            </div>

            <!-- Payment Method -->
            <div class="mobile-padding" style="background-color: #fff3cd; border-radius: 8px; padding: 15px; margin-bottom: 20px; border-right: 4px solid #ffc107;">
              <p class="mobile-font-small" style="margin: 0; font-size: 14px; color: #856404;">
                <strong>💳 طريقة الدفع:</strong> الدفع عند الاستلام (Cash on Delivery)
              </p>
            </div>

            <!-- Contact Info -->
            <div class="mobile-padding" style="background-color: #f0f9ff; border-radius: 8px; padding: 20px; margin-bottom: 20px; text-align: center;">
              <h3 class="mobile-font-medium" style="margin: 0 0 10px 0; color: #0369a1; font-size: 16px;">تواصل معنا</h3>
              <p class="mobile-font-small" style="margin: 5px 0; font-size: 14px; color: #0369a1;">
                📱 واتساب: <a href="https://wa.me/201031007445" style="color: #0369a1; text-decoration: none; font-weight: bold;">01031007445</a>
              </p>
              <p class="mobile-font-small" style="margin: 5px 0; font-size: 14px; color: #0369a1;">
                إذا كان لديك أي استفسارات، لا تتردد في التواصل معنا
              </p>
            </div>

            <!-- Thank You Message -->
            <div class="mobile-padding" style="text-align: center; padding: 20px 0;">
              <h2 class="mobile-font-large" style="color: #E03C31; font-size: 24px; margin: 0 0 10px 0;">شكراً لاختيارك PubThera! 🌟</h2>
              <p class="mobile-font-small" style="color: #6b7280; font-size: 14px; margin: 0;">نتطلع لخدمتك دائماً</p>
            </div>
          </div>

          <!-- Footer -->
          <div style="background-color: #f3f4f6; padding: 20px; text-align: center; border-top: 1px solid #e5e7eb;">
            <p style="margin: 0; font-size: 12px; color: #6b7280;">
              هذا الإيميل تم إرساله تلقائياً من نظام PubThera
            </p>
            <p style="margin: 5px 0 0 0; font-size: 12px; color: #6b7280;">
              © 2025 PubThera - جميع الحقوق محفوظة
            </p>
          </div>

        </div>
      </body>
      </html>
    `;

    // Plain text version
    const text = `
تأكيد طلبك من PubThera

مرحباً ${orderData.name},

تم استلام طلبك بنجاح! شكراً لثقتك بنا.

معلومات العميل:
- الاسم: ${orderData.name}
- البريد الإلكتروني: ${orderData.email}
- الهاتف: ${orderData.phone}
- العنوان: ${orderData.address}
- المدينة: ${orderData.city}
- منطقة التوصيل: ${orderData.deliveryArea}

المنتجات:
${orderData.items.map(item => `- ${item.name} (x${item.quantity}) - ${item.price * item.quantity} جنيه`).join('\n')}

ملخص الطلب:
- المجموع الفرعي: ${orderData.subtotal} جنيه
- رسوم التوصيل: ${orderData.deliveryFee} جنيه
${orderData.discount > 0 ? `- الخصم: -${orderData.discount} جنيه\n` : ''}
- الإجمالي: ${orderData.total} جنيه

طريقة الدفع: الدفع عند الاستلام

سنتواصل معك قريباً لتأكيد الطلب وترتيب التوصيل.

للتواصل معنا:
واتساب: 01031007445

شكراً لاختيارك PubThera!
    `;

    return this.sendEmail(orderData.email, subject, html, text);
  },
};
