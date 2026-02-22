"use client";

import { useState, useCallback } from "react";
import { Send, Check, Loader2, AlertCircle } from "lucide-react";
import { GlassInput } from "@/components/ui/GlassInput";
import { AnimateIn } from "@/components/ui/AnimateIn";
import type { ContactFormData } from "@/types/common";

const INQUIRY_TYPES = [
  "Product Inquiry",
  "Request a Quote",
  "Partnership Opportunity",
  "Technical Support",
  "General Question",
];

type FormStatus = "idle" | "submitting" | "success" | "error";

interface FormErrors {
  name?: string;
  email?: string;
  inquiryType?: string;
  message?: string;
}

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function ContactForm() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    phone: "",
    organization: "",
    inquiryType: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const validateField = useCallback(
    (field: keyof FormErrors, value: string): string | undefined => {
      switch (field) {
        case "name":
          if (!value.trim()) return "Full name is required";
          break;
        case "email":
          if (!value.trim()) return "Email address is required";
          if (!validateEmail(value)) return "Please enter a valid email address";
          break;
        case "inquiryType":
          if (!value) return "Please select an inquiry type";
          break;
        case "message":
          if (!value.trim()) return "Message is required";
          if (value.trim().length < 10) return "Message must be at least 10 characters";
          break;
      }
      return undefined;
    },
    []
  );

  const handleBlur = useCallback(
    (field: keyof FormErrors) => {
      setTouched((prev) => ({ ...prev, [field]: true }));
      const error = validateField(field, formData[field]);
      setErrors((prev) => ({ ...prev, [field]: error }));
    },
    [formData, validateField]
  );

  const handleChange = useCallback(
    (field: keyof ContactFormData, value: string) => {
      setFormData((prev) => ({ ...prev, [field]: value }));
      if (touched[field]) {
        const error = validateField(field as keyof FormErrors, value);
        setErrors((prev) => ({ ...prev, [field]: error }));
      }
    },
    [touched, validateField]
  );

  const isFormValid = useCallback((): boolean => {
    const requiredFields: (keyof FormErrors)[] = [
      "name",
      "email",
      "inquiryType",
      "message",
    ];
    return requiredFields.every(
      (field) => formData[field].trim() && !validateField(field, formData[field])
    );
  }, [formData, validateField]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const requiredFields: (keyof FormErrors)[] = [
      "name",
      "email",
      "inquiryType",
      "message",
    ];
    const newErrors: FormErrors = {};
    const newTouched: Record<string, boolean> = {};
    let hasErrors = false;

    requiredFields.forEach((field) => {
      newTouched[field] = true;
      const error = validateField(field, formData[field]);
      if (error) {
        newErrors[field] = error;
        hasErrors = true;
      }
    });

    setTouched((prev) => ({ ...prev, ...newTouched }));
    setErrors(newErrors);

    if (hasErrors) return;

    setStatus("submitting");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      setStatus("success");

      setTimeout(() => {
        setStatus("idle");
        setFormData({
          name: "",
          email: "",
          phone: "",
          organization: "",
          inquiryType: "",
          message: "",
        });
        setTouched({});
        setErrors({});
      }, 3000);
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Failed to send inquiry"
      );
    }
  };

  return (
    <AnimateIn variant="fadeLeft">
      <div className="glass-elevated rounded-3xl p-6 md:p-8">
        <AnimateIn variant="fadeUp">
          <h2 className="text-[26px] sm:text-[30px] md:text-[36px] font-bold text-text-primary mb-2">
            Send Us a{" "}
            <span className="gradient-text-primary">Message</span>
          </h2>
        </AnimateIn>
        <AnimateIn variant="fadeUp" delay={0.05}>
          <p className="text-[15px] text-text-muted mb-8">
            Fill out the form below and our team will get back to you within one
            business day.
          </p>
        </AnimateIn>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-5"
        >
          <AnimateIn variant="fadeUp" delay={0.1}>
            <GlassInput
              label="Full Name"
              type="text"
              placeholder="Your full name"
              required
              value={formData.name}
              onChange={(e) => handleChange("name", e.target.value)}
              onBlur={() => handleBlur("name")}
              error={touched.name ? errors.name : undefined}
              aria-describedby={errors.name ? "name-error" : undefined}
            />
          </AnimateIn>

          <AnimateIn variant="fadeUp" delay={0.14}>
            <GlassInput
              label="Email Address"
              type="email"
              placeholder="your@email.com"
              required
              value={formData.email}
              onChange={(e) => handleChange("email", e.target.value)}
              onBlur={() => handleBlur("email")}
              error={touched.email ? errors.email : undefined}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
          </AnimateIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <AnimateIn variant="fadeUp" delay={0.18}>
              <GlassInput
                label="Phone Number"
                type="tel"
                placeholder="+971 XX XXX XXXX"
                value={formData.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
              />
            </AnimateIn>
            <AnimateIn variant="fadeUp" delay={0.22}>
              <GlassInput
                label="Organization"
                type="text"
                placeholder="Hospital / Clinic / Company name"
                value={formData.organization}
                onChange={(e) => handleChange("organization", e.target.value)}
              />
            </AnimateIn>
          </div>

          <AnimateIn variant="fadeUp" delay={0.26}>
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-text-primary">
                Inquiry Type<span className="text-primary ml-0.5">*</span>
              </label>
              <select
                value={formData.inquiryType}
                onChange={(e) => handleChange("inquiryType", e.target.value)}
                onBlur={() => handleBlur("inquiryType")}
                required
                aria-describedby={errors.inquiryType ? "inquiry-error" : undefined}
                className={`w-full h-12 rounded-xl glass-input px-4 text-[15px] text-text-primary outline-none transition-all duration-200 appearance-none bg-[url('data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2212%22%20height%3D%2212%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%238A8AA0%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-no-repeat bg-[right_16px_center] focus:border-primary focus:shadow-[0_0_0_3px_rgba(197,39,37,0.1)] ${
                  !formData.inquiryType ? "text-text-muted" : ""
                } ${
                  touched.inquiryType && errors.inquiryType
                    ? "border-red-500 focus:border-red-500 focus:shadow-[0_0_0_3px_rgba(239,68,68,0.1)]"
                    : ""
                }`}
              >
                <option value="" disabled>
                  Select inquiry type
                </option>
                {INQUIRY_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
              {touched.inquiryType && errors.inquiryType && (
                <p className="text-xs text-red-500 flex items-center gap-1">
                  <AlertCircle size={12} />
                  {errors.inquiryType}
                </p>
              )}
            </div>
          </AnimateIn>

          <AnimateIn variant="fadeUp" delay={0.3}>
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-text-primary">
                Message<span className="text-primary ml-0.5">*</span>
              </label>
              <textarea
                value={formData.message}
                onChange={(e) => handleChange("message", e.target.value)}
                onBlur={() => handleBlur("message")}
                required
                placeholder="Tell us about your requirements..."
                rows={5}
                aria-describedby={errors.message ? "message-error" : undefined}
                className={`w-full min-h-[120px] rounded-xl glass-input px-4 py-3 text-[15px] text-text-primary placeholder:text-text-muted outline-none transition-all duration-200 resize-y focus:border-primary focus:shadow-[0_0_0_3px_rgba(197,39,37,0.1)] ${
                  touched.message && errors.message
                    ? "border-red-500 focus:border-red-500 focus:shadow-[0_0_0_3px_rgba(239,68,68,0.1)]"
                    : ""
                }`}
              />
              {touched.message && errors.message && (
                <p className="text-xs text-red-500 flex items-center gap-1">
                  <AlertCircle size={12} />
                  {errors.message}
                </p>
              )}
            </div>
          </AnimateIn>

          <AnimateIn variant="fadeUp" delay={0.34}>
            <button
              type="submit"
              disabled={!isFormValid() || status === "submitting"}
              className={`w-full h-[52px] rounded-full font-semibold text-white text-[15px] flex items-center justify-center gap-2.5 transition-all duration-300 cursor-pointer ${
                status === "success"
                  ? "bg-gradient-to-r from-emerald-500 to-green-400 shadow-[0_4px_20px_rgba(16,185,129,0.35)] scale-[1.01]"
                  : "gradient-primary hover:brightness-110 hover:scale-[1.01] shadow-[0_4px_16px_rgba(197,39,37,0.3)]"
              } ${
                !isFormValid() && status !== "submitting"
                  ? "opacity-50 cursor-not-allowed hover:scale-100"
                  : ""
              }`}
            >
              {status === "submitting" && (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Sending...
                </>
              )}
              {status === "success" && (
                <>
                  <Check size={18} />
                  Sent Successfully!
                </>
              )}
              {(status === "idle" || status === "error") && (
                <>
                  Send Inquiry
                  <Send size={16} />
                </>
              )}
            </button>
          </AnimateIn>

          <div aria-live="polite" className="min-h-[24px]">
            {status === "error" && errorMessage && (
              <p className="text-sm text-red-500 flex items-center gap-2">
                <AlertCircle size={16} />
                {errorMessage}
              </p>
            )}
            {status === "success" && (
              <p className="text-sm text-green-600 text-center">
                Thank you for your inquiry. We will get back to you shortly.
              </p>
            )}
          </div>
        </form>
      </div>
    </AnimateIn>
  );
}
