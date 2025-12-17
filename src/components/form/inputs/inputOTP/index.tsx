import React, { useState, useEffect, useRef } from "react";
import styled from "styled-components/native";
import { View, TextInput, Text, TouchableOpacity } from "react-native";
import {
   TimerText,
   OTPLabel,
   OTPBody,
   OTPInput,
   ResendText,
   OTPContainer,
} from "./style";

interface OTPInputComponentProps {
   onChange: (text: string) => void;
   handleResend: () => void;
}

const OTPInputComponent = ({
   onChange,
   handleResend,
}: OTPInputComponentProps) => {
   const [otp, setOtp] = useState<string[]>(["", "", "", "", ""]);
   const [timeRemaining, setTimeRemaining] = useState(15 * 60); // 15 minutes in seconds

   const inputRefs = useRef<(TextInput | null)[]>([]); // Array to hold references to each input field

   useEffect(() => {
      const timer = setInterval(() => {
         setTimeRemaining((prevTime) => {
            if (prevTime <= 0) {
               clearInterval(timer);
               return 0;
            }
            return prevTime - 1;
         });
      }, 1000);

      return () => clearInterval(timer); // Cleanup interval on component unmount
   }, []);

   const formatTime = (time: number) => {
      const minutes = Math.floor(time / 60);
      const seconds = time % 60;
      return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(
         2,
         "0"
      )}`;
   };

   const handleOtpChange = (text: string, index: number) => {
      const newOtp = [...otp];
      newOtp[index] = text;
      setOtp(newOtp);

      // Move to the next input field when a digit is entered
      if (text && index < otp.length - 1) {
         return inputRefs.current[index + 1]?.focus(); // Focus on the next input field
      }

      if (text && index + 1 == otp.length) return;

      inputRefs.current[index - 1]?.focus();
   };

   useEffect(() => {
      onChange(otp.join(""));
   }, [otp]);

   const handleResendOTP = () => {
      handleResend();
      setTimeRemaining(15 * 60); // Reset to 15 minutes
   };

   return (
      <OTPContainer>
         {/* <OTPLabel>Digite o código recebido por email</OTPLabel> */}
         <TimerText>Expira em: {formatTime(timeRemaining)}</TimerText>

         <OTPBody>
            {otp.map((digit, index) => (
               <OTPInput
                  key={index}
                  ref={(el) => (inputRefs.current[index] = el)} // Store reference of each input
                  value={digit}
                  onChangeText={(text) => handleOtpChange(text, index)}
                  maxLength={1}
                  selectionColor="gray"
                  keyboardType="numeric"
                  autoFocus={index === 0} // Auto-focus the first input
               />
            ))}
         </OTPBody>

         <TouchableOpacity onPress={handleResendOTP}>
            <ResendText>Não recebeu o código pelo email?</ResendText>
         </TouchableOpacity>
      </OTPContainer>
   );
};

export default OTPInputComponent;
