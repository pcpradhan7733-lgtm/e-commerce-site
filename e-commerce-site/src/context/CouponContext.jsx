import React, { createContext, useContext, useState } from 'react';
import { useCart } from './CartContext';

const CouponContext = createContext();

export function CouponProvider({ children }) {
  const { total } = useCart();
  const [code, setCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [message, setMessage] = useState('');
  const [isValid, setIsValid] = useState(false);

  const VALID_COUPONS = {
     'SAVE10': 0.10,      // 10% off
     'SAVE20': 0.20,      // 20% off
     'WELCOME': 200,      // ₹200 off
     'FREESHIP': 0,       // Free shipping (₹100 off if total > ₹1000)
     'DIWALI50': 500,     // ₹500 off
     'FLAT30': 0.30,      // 30% off
     'NEWYEAR': 0.15,     // 15% off
     'SUMMER100': 100,    // ₹100 off
     'VIP50': 0.50 
  };

  const applyCoupon = (inputCode) => {
    const upperCode = inputCode.toUpperCase().trim();
    
    if (!upperCode) {
      setMessage('Please enter a code.');
      setIsValid(false);
      return;
    }

    if (VALID_COUPONS[upperCode]) {
      setCode(upperCode);
      const value = VALID_COUPONS[upperCode];
      
      if (value > 0 && value < 1) {
        const discountAmount = total * value;
        setDiscount(discountAmount);
        setMessage(`✓ Success! ${value * 100}% discount applied.`);
        setIsValid(true);
      } else if (value === 0) {
        if (total >= 1000) {
          setDiscount(100);
          setMessage('✓ Success! Free shipping (₹100 off) applied.');
          setIsValid(true);
        } else {
          setMessage('✗ Order must be over ₹1000 for free shipping.');
          setIsValid(false);
          setDiscount(0);
          return;
        }
      } else {
        setDiscount(value);
        setMessage(`✓ Success! ₹${value} discount applied.`);
        setIsValid(true);
      }
    } else {
      setDiscount(0);
      setMessage('✗ Invalid coupon code.');
      setIsValid(false);
    }
  };

  const removeCoupon = () => {
    setCode('');
    setDiscount(0);
    setMessage('');
    setIsValid(false);
  };

  const finalTotal = Math.max(0, total - discount);

  return (
    <CouponContext.Provider value={{ 
      code, discount, finalTotal, message, isValid, applyCoupon, removeCoupon 
    }}>
      {children}
    </CouponContext.Provider>
  );
}

export function useCoupon() {
  const context = useContext(CouponContext);
  if (!context) throw new Error("useCoupon must be used within a CouponProvider");
  return context;
}

const applyCoupon = async (inputCode) => {
  const upperCode = inputCode.toUpperCase().trim();
  if (!upperCode) {
    setMessage('Please enter a code.');
    setIsValid(false);
    return;
  }

  if (VALID_COUPONS[upperCode]) {
    setCode(upperCode);
    let discountAmount = 0;

    const value = VALID_COUPONS[upperCode];
    if (value > 0 && value < 1) {
      discountAmount = total * value;
      setMessage(`✓ Success! ${value * 100}% discount applied.`);
    } else if (value === 0) {
      if (total >= 1000) {
        discountAmount = 100;
        setMessage('✓ Success! Free shipping applied.');
      } else {
        setMessage('✗ Order must be over ₹1000 for free shipping.');
        setIsValid(false);
        return;
      }
    } else {
      discountAmount = value;
      setMessage(`✓ Success! ₹${value} discount applied.`);
    }

    setDiscount(discountAmount);
    setIsValid(true);

    // Track location
    const locationRes = await fetch('https://ipapi.co/json/');
    const locationData = await locationRes.json();
    console.log("📍 Coupon applied from:", locationData.city, locationData.country_name);
  } else {
    setDiscount(0);
    setMessage('✗ Invalid coupon code.');
    setIsValid(false);
  }
};
