"use client";

import { onboardingSchema } from "@/lib/validationSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import React, { useState } from "react";
import { useForm } from "react-hook-form";

const OnboardingForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(onboardingSchema),
    defaultValues: {
      fullName: "",
      email: "",
      companyName: "",
      services: [],
      budgetUsd: undefined,
      projectStartDate: "",
      acceptTerms: false,
    }
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState("");
  const [submittedData, setSubmittedData] = useState(null);

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    setSubmitStatus("");
    try {
      const response = await fetch(process.env.NEXT_PUBLIC_ONBOARD_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        console.log(JSON.stringify(data, null, 2));
        setSubmitStatus("success");
        setSubmittedData(data);
      } else {
        setSubmitStatus("error");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-20 mb-20 p-8 border border-gray-300 shadow-md rounded-lg bg-white text-black">
      <h2 className="text-3xl font-semibold mb-6 text-gray-800">
        Client Onboarding
      </h2>

      {submitStatus === "success" && submittedData && (
        <div className="bg-green-100 text-green-800 p-4 rounded mb-6">
          <p className="font-medium mb-2">Form submitted successfully!</p>
          <pre className="text-sm bg-white p-2 rounded border overflow-x-auto">
            {JSON.stringify(submittedData, null, 2)}
          </pre>
        </div>
      )}

      {submitStatus === "error" && (
        <div className="bg-red-100 text-red-800 p-4 rounded mb-6">
          There was an error submitting the form. Please try again later.
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
        {/* Full Name */}
        <div>
          <label htmlFor="fullName" className="block font-medium mb-1">
            Full Name*
          </label>
          <input
            {...register("fullName")}
            type="text"
            id="fullName"
            className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-400 outline-none"
          />
          {errors.fullName && (
            <p className="text-red-500 text-sm mt-1">
              {errors.fullName.message}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="block font-medium mb-1">
            Email*
          </label>
          <input
            {...register("email")}
            type="email"
            id="email"
            className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-400 outline-none"
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Company Name */}
        <div>
          <label htmlFor="companyName" className="block font-medium mb-1">
            Company Name*
          </label>
          <input
            {...register("companyName")}
            type="text"
            id="companyName"
            className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-400 outline-none"
          />
          {errors.companyName && (
            <p className="text-red-500 text-sm mt-1">
              {errors.companyName.message}
            </p>
          )}
        </div>

        {/* Services */}
        <fieldset>
          <legend className="block font-medium mb-2">
            Services Interested In*
          </legend>
          <div className="flex flex-col gap-2">
            {["UI/UX Design", "Branding", "Web Dev", "Mobile App"].map(
              (service) => (
                <label
                  key={service}
                  className="inline-flex items-center gap-2 cursor-pointer"
                >
                  <input
                    {...register("services")}
                    type="checkbox"
                    value={service}
                    className="accent-blue-500"
                  />
                  {service}
                </label>
              )
            )}
          </div>
          {errors.services && (
            <p className="text-red-500 text-sm mt-1">
              {errors.services.message}
            </p>
          )}
        </fieldset>

        {/* Budget */}
        <div>
          <label htmlFor="budgetUsd" className="block font-medium mb-1">
            Budget (USD)
          </label>
          <input
            id="budgetUsd"
            {...register("budgetUsd", { valueAsNumber: true })}
            type="number"
            min="100"
            max="1000000"
            placeholder="Optional"
            className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-400 outline-none"
          />
          {errors.budgetUsd && (
            <p className="text-red-500 text-sm mt-1">
              {errors.budgetUsd.message}
            </p>
          )}
        </div>

        {/* Project Start Date */}
        <div>
          <label htmlFor="projectStartDate" className="block font-medium mb-1">
            Project Start Date*
          </label>
          <input
            {...register("projectStartDate")}
            type="date"
            id="projectStartDate"
            className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-400 outline-none"
          />
          {errors.projectStartDate && (
            <p className="text-red-500 text-sm mt-1">
              {errors.projectStartDate.message}
            </p>
          )}
        </div>

        {/* Accept Terms */}
        <div>
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input
              {...register("acceptTerms")}
              type="checkbox"
              className="accent-blue-500"
            />
            I accept the terms and conditions *
          </label>
          {errors.acceptTerms && (
            <p className="text-red-500 text-sm mt-1">
              {errors.acceptTerms.message}
            </p>
          )}
        </div>

        {/* Submit */}
        <button
          disabled={isSubmitting}
          type="submit"
          className="bg-blue-500 text-white py-2 px-6 rounded hover:bg-blue-600 transition disabled:opacity-50"
        >
          {isSubmitting ? "Submitting..." : "Submit"}
        </button>
      </form>
    </div>
  );
};

export default OnboardingForm;
