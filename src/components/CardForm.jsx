import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Button } from "./ui/Button";
import { Input } from "./ui/input";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

// Yup validation schema
const schema = yup.object({
  cardHolder: yup.string().required("Can't be blank"),
  cardNumber: yup
    .string()
    .matches(/^\d{4} \d{4} \d{4} \d{4}$/, "Wrong format, numbers only")
    .required("Can't be blank"),
  expiryMonth: yup
    .string()
    .required("Can't be blank")
    .matches(/^(0[1-9]|1[0-2])$/, "Must be valid MM format"),
  expiryYear: yup
    .string()
    .required("Can't be blank")
    .matches(/^\d{2}$/, "Must be YY format"),
  cvc: yup
    .string()
    .required("Can't be blank")
    .matches(/^\d{3}$/, "Must be 3 digits"),
});

export const CardForm = ({ onUpdate }) => {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    mode: "onChange",
    resolver: yupResolver(schema),
    defaultValues: {
      cardHolder: "",
      cardNumber: "",
      expiryMonth: "",
      expiryYear: "",
      cvc: "",
    },
  });

  // Watch all form values and update parent component
  const watchedValues = watch();
  useEffect(() => {
    // onUpdate(watchedValues);
  }, [watchedValues, onUpdate]);

  // Format card number as user types
  const handleCardNumberChange = (e) => {
    let value = e.target.value.replace(/\s/g, "").replace(/[^0-9]/gi, "");
    const formattedValue = value.match(/.{1,4}/g)?.join(" ") || value;
    setValue("cardNumber", formattedValue);
  };

  // Ensure only numbers for month/year/cvc
  const handleNumericInput = (e, fieldName, maxLength) => {
    const value = e.target.value.replace(/[^0-9]/g, "").slice(0, maxLength);
    setValue(fieldName, value);
  };

  const navigate = useNavigate();
  const onSubmit = (data) => {
    console.log("Form submitted:", data);
    // Navigate to success page with card data
    navigate("/success", {
      state: { cardData: data },
    });
  };

  return (
    <form
      className="w-full max-w-md mx-auto p-10 lg:p-8 flex flex-col gap-6"
      onSubmit={handleSubmit(onSubmit)}
    >
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          CARDHOLDER NAME
        </label>
        <Input
          {...register("cardHolder")}
          placeholder="e.g. Jane Appleseed"
          className="w-full"
        />
        <p className="text-red-500 text-sm mt-1">
          {errors.cardHolder?.message || ""}
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          CARD NUMBER
        </label>
        <Input
          {...register("cardNumber")}
          placeholder="e.g. 1234 5678 9123 0000"
          className="w-full"
          onChange={handleCardNumberChange}
          maxLength={19}
        />
        <p className="text-red-500 text-sm mt-1">
          {errors.cardNumber?.message || ""}
        </p>
      </div>

      <div className="flex gap-4">
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            EXP. DATE (MM/YY)
          </label>
          <div className="flex gap-2">
            <Input
              {...register("expiryMonth")}
              maxLength={2}
              placeholder="MM"
              className="flex-1"
              onChange={(e) => handleNumericInput(e, "expiryMonth", 2)}
            />
            <Input
              {...register("expiryYear")}
              maxLength={2}
              placeholder="YY"
              className="flex-1"
              onChange={(e) => handleNumericInput(e, "expiryYear", 2)}
            />
          </div>
          <p className="text-red-500 text-sm mt-1">
            {errors.expiryMonth?.message || errors.expiryYear?.message || ""}
          </p>
        </div>

        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            CVC
          </label>
          <Input
            {...register("cvc")}
            maxLength={3}
            placeholder="e.g. 123"
            className="w-full"
            onChange={(e) => handleNumericInput(e, "cvc", 3)}
          />
          <p className="text-red-500 text-sm mt-1">
            {errors.cvc?.message || ""}
          </p>
        </div>
      </div>

      <Button
        type="submit"
        // disabled={!isValid}
        className="w-full bg-indigo-900 hover:bg-indigo-950 disabled:bg-gray-400 text-white py-3 px-4 rounded-lg mt-4"
      >
        Confirm
      </Button>
    </form>
  );
};
