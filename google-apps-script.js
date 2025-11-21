/**
 * Google Apps Script for PubThera Orders
 * 
 * Instructions:
 * 1. Go to https://script.google.com/
 * 2. Create a new project
 * 3. Replace the default code with this code
 * 4. Create a Google Sheet for orders
 * 5. Update the SPREADSHEET_ID below
 * 6. Deploy as web app with execute permissions for "Anyone"
 * 7. Copy the web app URL to your React app
 */

// Replace with your Google Sheet ID
// To get the ID: Open your Google Sheet, copy the ID from the URL
// Example: https://docs.google.com/spreadsheets/d/1ABC123XYZ456/edit
// The ID is: 1ABC123XYZ456
const SPREADSHEET_ID = '1dLVVpqOasAoEcdIljKSWhKz393lUthvDiMjlQaLFcuM';
const SHEET_NAME = 'Orders';

/**
 * Handle POST requests from the website
 */
function doPost(e) {
  try {
    // Enhanced logging for debugging
    console.log('=== POST Request Received ===');
    console.log('Full request object:', JSON.stringify(e, null, 2));
    console.log('Post data:', e.postData);
    console.log('Parameters:', e.parameter);
    
    let data;
    
    // Handle different content types
    if (e.postData && e.postData.contents) {
      console.log('Processing JSON data...');
      try {
        data = JSON.parse(e.postData.contents);
        console.log('Parsed JSON data:', data);
      } catch (jsonError) {
        console.log('JSON parsing failed, using form data:', jsonError);
        data = e.parameter;
      }
    } else {
      console.log('Using parameter data...');
      data = e.parameter;
    }
    
    console.log('Final data to process:', data);
    
    // Check if SPREADSHEET_ID is set
    if (SPREADSHEET_ID === 'YOUR_GOOGLE_SHEET_ID_HERE') {
      throw new Error('SPREADSHEET_ID not configured. Please update the script with your Google Sheet ID.');
    }
    
    // Validate required data
    if (!data.customerName || !data.customerPhone) {
      console.log('Missing required data:', {
        customerName: data.customerName,
        customerPhone: data.customerPhone
      });
      throw new Error('Missing required customer information');
    }
    
    // Add order to spreadsheet
    console.log('Adding order to spreadsheet...');
    const result = addOrderToSheet(data);
    console.log('Order added successfully:', result);
    
    // Send confirmation email (optional)
    // sendConfirmationEmail(data);
    
    const response = {
      success: true,
      message: 'Order submitted successfully',
      orderId: data.orderId,
      timestamp: new Date().toISOString(),
      rowAdded: result.row
    };
    
    console.log('Sending response:', response);
    
    return ContentService
      .createTextOutput(JSON.stringify(response))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    console.error('=== ERROR in doPost ===');
    console.error('Error message:', error.message);
    console.error('Error stack:', error.stack);
    
    const errorResponse = {
      success: false,
      error: error.toString(),
      timestamp: new Date().toISOString(),
      debug: {
        spreadsheetId: SPREADSHEET_ID,
        sheetName: SHEET_NAME
      }
    };
    
    console.log('Sending error response:', errorResponse);
    
    return ContentService
      .createTextOutput(JSON.stringify(errorResponse))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Handle GET requests (for testing)
 */
function doGet(e) {
  return ContentService
    .createTextOutput('PubThera Orders API is running')
    .setMimeType(ContentService.MimeType.TEXT);
}

/**
 * Count how many times FIRST100 was used with a real discount
 */
function countFirst100Uses_(sheet) {
  try {
    var lastRow = sheet.getLastRow();
    if (lastRow < 2) {
      return 0;
    }

    var dataRange = sheet.getRange(2, 1, lastRow - 1, sheet.getLastColumn());
    var values = dataRange.getValues();

    // Based on current headers: Discount (EGP) = column 14, Promo Code = column 15
    var DISCOUNT_COL_INDEX = 14 - 1;
    var PROMO_CODE_COL_INDEX = 15 - 1;
    var count = 0;

    for (var i = 0; i < values.length; i++) {
      var row = values[i];
      var promo = String(row[PROMO_CODE_COL_INDEX] || '').toUpperCase().trim();
      var discount = Number(row[DISCOUNT_COL_INDEX] || 0);

      if (promo === 'FIRST100' && discount > 0) {
        count++;
      }
    }

    return count;
  } catch (error) {
    console.error('Error counting FIRST100 uses:', error);
    return 0;
  }
}

/**
 * Add order data to Google Sheet
 */
function addOrderToSheet(data) {
  try {
    console.log('=== Adding Order to Sheet ===');
    console.log('SPREADSHEET_ID:', SPREADSHEET_ID);
    console.log('SHEET_NAME:', SHEET_NAME);
    console.log('Data received:', data);
    
    const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
    console.log('Spreadsheet opened successfully');
    
    let sheet = spreadsheet.getSheetByName(SHEET_NAME);
    console.log('Sheet found:', sheet ? 'Yes' : 'No');
    
    // Create sheet if it doesn't exist
    if (!sheet) {
      sheet = spreadsheet.insertSheet(SHEET_NAME);
      
      // Add headers
      const headers = [
        'Timestamp',
        'Order ID',
        'Customer Name',
        'Email',
        'Phone',
        'Address',
        'City',
        'Delivery Area',
        'Notes',
        'Items',
        'Item Count',
        'Subtotal (EGP)',
        'Delivery Fee (EGP)',
        'Discount (EGP)',
        'Promo Code',
        'Total (EGP)',
        'Payment Method',
        'Status'
      ];
      
      sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
      
      // Format header row
      const headerRange = sheet.getRange(1, 1, 1, headers.length);
      headerRange.setBackground('#E03C31');
      headerRange.setFontColor('#FFFFFF');
      headerRange.setFontWeight('bold');
    }
    
    // Calculate financial fields and apply FIRST100 limit (max 100 uses)
    var timestamp = data.timestamp || new Date().toLocaleString('en-GB', { timeZone: 'Africa/Cairo' });
    var orderId = data.orderId || `PUB-${Date.now()}`;
    var subtotal = parseFloat(data.subtotal) || 0;
    var deliveryFee = parseFloat(data.deliveryFee) || 0;
    var discount = parseFloat(data.discount) || 0;
    var promoCode = (data.promoCode || '').toString().toUpperCase().trim();

    if (promoCode === 'FIRST100') {
      var usedCount = countFirst100Uses_(sheet);
      console.log('FIRST100 current uses:', usedCount);
      if (usedCount >= 100) {
        console.log('FIRST100 limit reached, removing discount for this order');
        discount = 0;
        // If you prefer to clear the promo code after limit is reached:
        // promoCode = '';
      }
    }

    var total = subtotal + deliveryFee - discount;

    // Prepare row data
    const rowData = [
      timestamp,
      orderId,
      data.customerName || '',
      data.customerEmail || '',
      data.customerPhone || '',
      data.customerAddress || '',
      data.customerCity || '',
      data.deliveryArea || '',
      data.notes || '',
      data.items || '',
      data.itemCount || 0,
      subtotal,
      deliveryFee,
      discount,
      promoCode,
      total,
      data.paymentMethod || 'Cash on Delivery',
      data.orderStatus || 'Pending'
    ];
    
    // Add the new row
    sheet.appendRow(rowData);
    
    // Auto-resize columns
    sheet.autoResizeColumns(1, rowData.length);
    
    // Add conditional formatting for status
    const lastRow = sheet.getLastRow();
    const statusCell = sheet.getRange(lastRow, 18); // Status column (updated position)
    
    if (data.orderStatus === 'Pending') {
      statusCell.setBackground('#FFF3CD');
    } else if (data.orderStatus === 'Completed') {
      statusCell.setBackground('#D4EDDA');
    }
    
    console.log('Order added to sheet successfully');
    return { success: true, row: lastRow };
    
  } catch (error) {
    console.error('Error adding to sheet:', error);
    throw error;
  }
}

/**
 * Send confirmation email (optional feature)
 */
function sendConfirmationEmail(data) {
  try {
    const subject = `Order Confirmation - ${data.orderId}`;
    const body = `
Dear ${data.customerName},

Thank you for your order from PubThera!

Order Details:
- Order ID: ${data.orderId}
- Total: ${data.total} EGP
- Payment: Cash on Delivery
- Delivery Address: ${data.customerAddress}, ${data.customerCity}

Items:
${data.items}

We will contact you soon to confirm your order.

Best regards,
PubThera Team
    `;
    
    // Note: You'll need to set up email permissions
    // MailApp.sendEmail(data.customerEmail, subject, body);
    
    console.log('Confirmation email prepared');
  } catch (error) {
    console.error('Error sending email:', error);
  }
}

/**
 * Test function to verify setup
 */
function testSetup() {
  const testData = {
    timestamp: new Date().toLocaleString(),
    orderId: 'TEST-001',
    customerName: 'Test Customer',
    customerEmail: 'test@example.com',
    customerPhone: '01234567890',
    customerAddress: 'Test Address',
    customerCity: 'Cairo',
    deliveryArea: 'cairo',
    notes: 'Test order',
    items: 'Test Product (x1) - 100 EGP',
    itemCount: 1,
    subtotal: 100,
    deliveryFee: 65,
    discount: 0,
    promoCode: '',
    total: 165,
    paymentMethod: 'Cash on Delivery',
    orderStatus: 'Test'
  };
  
  try {
    const result = addOrderToSheet(testData);
    console.log('Test successful:', result);
    return 'Test completed successfully';
  } catch (error) {
    console.error('Test failed:', error);
    return 'Test failed: ' + error.toString();
  }
}
