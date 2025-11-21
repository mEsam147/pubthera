// Google Sheets Integration for PubThera Orders

// Google Apps Script Web App URL - Replace with your actual URL after deployment
// Example: 'https://script.google.com/macros/s/AKfycbx...../exec'
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwVIv5jjVJMF9UENXswzjNA0vbS0fxNT-DUdou6jVR43bPMFdNKUyg8-xwXLA3UNnxZ/exec';

/**
 * Submit order data to Google Sheets
 * @param {Object} orderData - Order information
 * @returns {Promise} - Response from Google Sheets
 */
export const submitOrderToGoogleSheets = async (orderData) => {
  try {
    // Prepare data for Google Sheets
    const sheetData = {
      // Order Information
      timestamp: new Date().toLocaleString('en-GB', { 
        timeZone: 'Africa/Cairo',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      }),
      orderId: `PUB-${Date.now()}`,
      
      // Customer Information
      customerName: orderData.name,
      customerEmail: orderData.email,
      customerPhone: orderData.phone,
      customerAddress: orderData.address,
      customerCity: orderData.city,
      deliveryArea: orderData.deliveryArea,
      notes: orderData.notes || '',
      
      // Order Details
      items: orderData.items.map(item => 
        `${item.name} (x${item.quantity}) - ${item.price * item.quantity} EGP`
      ).join('\n'),
      
      // Financial Information
      subtotal: orderData.subtotal,
      deliveryFee: orderData.deliveryFee,
      discount: orderData.discount || 0,
      promoCode: orderData.promoCode || '',
      total: orderData.total,
      
      // Additional Information
      itemCount: orderData.items.reduce((sum, item) => sum + item.quantity, 0),
      paymentMethod: 'Cash on Delivery',
      orderStatus: 'Pending',
      
      // Detailed Items (for separate sheet if needed)
      itemsDetailed: JSON.stringify(orderData.items)
    };

    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors', // Required for Google Apps Script
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(sheetData)
    });

    // Note: no-cors mode means we can't read the response
    // We'll assume success if no error is thrown
    return { success: true, data: sheetData };
    
  } catch (error) {
    console.error('Error submitting to Google Sheets:', error);
    throw new Error('Failed to submit order to Google Sheets');
  }
};

/**
 * Alternative method using form data (more reliable with Google Apps Script)
 */
export const submitOrderToGoogleSheetsForm = async (orderData) => {
  try {
    const formData = new FormData();
    
    // Add all data as form fields
    formData.append('timestamp', new Date().toLocaleString('en-GB', { 
      timeZone: 'Africa/Cairo',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    }));
    formData.append('orderId', `PUB-${Date.now()}`);
    formData.append('customerName', orderData.name);
    formData.append('customerEmail', orderData.email);
    formData.append('customerPhone', orderData.phone);
    formData.append('customerAddress', orderData.address);
    formData.append('customerCity', orderData.city);
    formData.append('deliveryArea', orderData.deliveryArea);
    formData.append('notes', orderData.notes || '');
    formData.append('items', orderData.items.map(item => 
      `${item.name} (x${item.quantity}) - ${item.price * item.quantity} EGP`
    ).join('\n'));
    formData.append('subtotal', orderData.subtotal);
    formData.append('deliveryFee', orderData.deliveryFee);
    formData.append('discount', orderData.discount || 0);
    formData.append('promoCode', orderData.promoCode || '');
    formData.append('total', orderData.total);
    formData.append('itemCount', orderData.items.reduce((sum, item) => sum + item.quantity, 0));
    formData.append('paymentMethod', 'Cash on Delivery');
    formData.append('orderStatus', 'Pending');

    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      body: formData
    });

    return { success: true, orderId: `PUB-${Date.now()}` };
    
  } catch (error) {
    console.error('Error submitting to Google Sheets:', error);
    throw new Error('Failed to submit order');
  }
};

/**
 * Validate order data before submission
 */
export const validateOrderData = (orderData) => {
  const required = ['name', 'email', 'phone', 'address', 'city', 'deliveryArea'];
  const missing = required.filter(field => !orderData[field]);
  
  if (missing.length > 0) {
    throw new Error(`Missing required fields: ${missing.join(', ')}`);
  }
  
  if (!orderData.items || orderData.items.length === 0) {
    throw new Error('No items in cart');
  }
  
  return true;
};
