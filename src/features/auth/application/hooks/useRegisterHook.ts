"use client";

import { FormEvent, ChangeEvent, useState } from "react";
import { useRouter } from "next/navigation";
import {
  registerUserService,
  googleSignInService,
  RegisterInput,
} from "../../services/registerService";
import { toast } from "sonner";

type RegisterValues = {
  name: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNo: string;
  state: string;
  city: string;
  role: string;
  password: string;
  confirmPassword: string;
};

export const useRegister = () => {
  const router = useRouter();

  const [values, setValues] = useState<RegisterValues>({
    name: "",
    firstName: "",
    lastName: "",
    email: "",
    phoneNo: "",
    state: "",
    city: "",
    role: "student",
    password: "",
    confirmPassword: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleInputChange =
    (field: keyof RegisterValues) => (e: ChangeEvent<HTMLInputElement>) => {
      setValues((prev) => ({ ...prev, [field]: e.target.value }));
    };

  const handleRoleChange = (value: string) => {
    setValues((prev) => ({ ...prev, role: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setIsSuccess(false);

    if (!values.phoneNo || values.phoneNo.trim().length < 10) {
      const message = "Mobile number must be at least 10 digits.";
      setError(message);
      toast.error(message);
      return;
    }

    const mobileRegex = /^[0-9]+$/;
    if (!mobileRegex.test(values.phoneNo)) {
      const message = "Mobile number must contain only digits.";
      setError(message);
      toast.error(message);
      return;
    }

    if (!values.password || !values.confirmPassword) {
      const message = "Password is required";
      setError(message);
      toast.error(message);
      return;
    }

    if (values.password !== values.confirmPassword) {
      const message = "Passwords do not match";
      setError(message);
      toast.error(message);
      return;
    }

    setIsLoading(true);

    const payload: RegisterInput = {
      name: `${values.firstName} ${values.lastName}`.trim(),
      firstName: values.firstName,
      lastName: values.lastName,
      email: values.email,
      phoneNo: values.phoneNo,
      state: values.state,
      city: values.city,
      role: values.role,
      password: values.password,
    };

    const result = await registerUserService(payload);

    if (!result.ok) {
      let message = result.error ?? "Unable to register";

      if (result.error === "USER_ALREADY_EXISTS") {
        message =
          "A user with this email already exists. Please log in instead.";
      } else if (result.status === 400) {
        message = "Please check your details and try again.";
      } else if (result.status >= 500) {
        message = "Something went wrong on our side. Please try again later.";
      }

      setError(message);
      toast.error(message);
      setIsSuccess(false);
    } else {
      setIsSuccess(true);
      toast.success("Account created. Logging you in...");
      router.push("/");
    }

    setIsLoading(false);
  };

  const handleGoogleSignIn = async () => {
    await googleSignInService();
  };

  const fields = {
    firstName: {
      value: values.firstName,
      onChange: handleInputChange("firstName"),
    },
    lastName: {
      value: values.lastName,
      onChange: handleInputChange("lastName"),
    },
    email: {
      value: values.email,
      onChange: handleInputChange("email"),
    },
    phoneNo: {
      value: values.phoneNo,
      onChange: handleInputChange("phoneNo"),
    },
    state: {
      value: values.state,
      onChange: handleInputChange("state"),
    },
    city: {
      value: values.city,
      onChange: handleInputChange("city"),
    },
    password: {
      value: values.password,
      onChange: handleInputChange("password"),
    },
    confirmPassword: {
      value: values.confirmPassword,
      onChange: handleInputChange("confirmPassword"),
    },
  };

  const roleSelectProps = {
    value: values.role,
    onValueChange: handleRoleChange,
  };

  return {
    fields,
    roleSelectProps,
    isLoading,
    error,
    isSuccess,
    handleSubmit,
    handleGoogleSignIn,
  };
};
